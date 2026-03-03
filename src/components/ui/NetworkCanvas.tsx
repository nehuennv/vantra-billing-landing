import { useEffect, useRef } from 'react';

// ── Tunables ───────────────────────────────────────────────────────────────────
const NODE_COUNT = 48;
const MAX_LINK_DIST = 155;
const DRIFT_SPEED = 0.9;
// Aumentamos el radio para que atrape más nodos "de lejos", dando sensación de red elástica grande
const MOUSE_RADIUS = 350;
const INNER_RADIUS = MOUSE_RADIUS * 0.42;
// ⚡ Multiplicamos las fuerzas x4 y x3 para que reaccione rápido y "escape" o "siga" más fuerte
const ATTRACT_F = 0.12;
const REPEL_F = 0.18;

// Brand sky hue but desaturated/shifted to act as subtle background mesh.
// This is NOT the exact brand #0ea5e9 (14,165,233) — it's a slate-cyan tint
// that harmonizes with the brand without competing for attention against
// the badge, headline highlight, or CTA buttons.
const CR = 120, CG = 170, CB = 200;

// ── Center exclusion zone ──────────────────────────────────────────────────────
// Dims the canvas in the center where Hero text lives —
// prevents the mesh from bleeding through the badge/headline.
const CENTER_FADE_W = 560; // px — roughly matches max-w-4xl headline
const CENTER_FADE_H = 340; // px — covers badge + h1 + paragraph area

interface Node {
    x: number; y: number;
    vx: number; vy: number;
    r: number;
    op: number;
}

function initNodes(W: number, H: number, out: Node[]): void {
    for (let i = 0; i < NODE_COUNT; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = (0.35 + Math.random() * 0.75) * DRIFT_SPEED;
        out[i] = {
            x: Math.random() * W, y: Math.random() * H,
            vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
            r: 1.8 + Math.random() * 2.2,
            op: 0.35 + Math.random() * 0.35,
        };
    }
}

const NetworkCanvas = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef<{ x: number; y: number } | null>(null);
    const rafRef = useRef<number>(0);
    const prevTsRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        const parent = canvas?.parentElement;
        if (!canvas || !parent) return;

        const ctx = canvas.getContext('2d', { alpha: true, willReadFrequently: false });
        if (!ctx) return;

        let W = 0, H = 0;
        const nodes: Node[] = new Array(NODE_COUNT);

        // Pre-alloc buffers (zero GC)
        const mf = new Float32Array(NODE_COUNT);
        const nbBuf = new Int16Array(NODE_COUNT * NODE_COUNT);
        const nbOffset = new Int32Array(NODE_COUNT);
        const nbCount = new Int32Array(NODE_COUNT);
        const edgeSeen = new Uint8Array(NODE_COUNT * NODE_COUNT);
        const triSeen = new Uint32Array(NODE_COUNT * NODE_COUNT);

        const resize = () => {
            const rect = parent.getBoundingClientRect();
            W = rect.width; H = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = W * dpr; canvas.height = H * dpr;
            canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);
            initNodes(W, H, nodes);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(parent);

        // Smooth mouse states
        let sMouseX = 0;
        let sMouseY = 0;
        let sMouseOp = 0;

        const onMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };
        const onLeave = () => { mouseRef.current = null; };
        parent.addEventListener('mousemove', onMove, { passive: true });
        parent.addEventListener('mouseleave', onLeave, { passive: true });

        const CELL = MAX_LINK_DIST;

        const buildGrid = (cols: number) => {
            const grid: Record<number, number[]> = {};
            for (let i = 0; i < NODE_COUNT; i++) {
                const n = nodes[i];
                const key = Math.floor(n.x / CELL) + Math.floor(n.y / CELL) * cols;
                if (!grid[key]) grid[key] = [];
                grid[key].push(i);
            }
            return grid;
        };

        // Elliptical distance: 0 at center → 1 at edge of exclusion zone → >1 outside
        const centerDist = (nx: number, ny: number) => {
            const dx = (nx - W * 0.5) / (CENTER_FADE_W * 0.5);
            const dy = (ny - H * 0.5) / (CENTER_FADE_H * 0.5);
            return Math.sqrt(dx * dx + dy * dy);
        };

        // Opacity multiplier: 0 in center, ramps to 1 outside exclusion zone
        const centerMul = (nx: number, ny: number) => {
            const d = centerDist(nx, ny);
            if (d >= 1.4) return 1;     // Fully visible outside edge
            if (d <= 0.6) return 0.06;   // Nearly invisible at dead center
            return 0.06 + (d - 0.6) / 0.8 * 0.94; // Smooth ramp
        };

        const draw = (ts: number) => {
            const dt = Math.min(ts - prevTsRef.current, 40);
            prevTsRef.current = ts;
            const dtF = dt / 16.67;

            ctx.clearRect(0, 0, W, H);
            ctx.globalAlpha = 1;

            // ── Mouse smoothing logic for premium feel ─────────────
            if (mouseRef.current) {
                if (sMouseOp === 0) {
                    sMouseX = mouseRef.current.x;
                    sMouseY = mouseRef.current.y;
                } else {
                    sMouseX += (mouseRef.current.x - sMouseX) * 0.12;
                    sMouseY += (mouseRef.current.y - sMouseY) * 0.12;
                }
                sMouseOp += (1 - sMouseOp) * 0.08;
            } else {
                sMouseOp += (0 - sMouseOp) * 0.08;
            }
            const activeMouse = sMouseOp > 0.001;
            const mouse = activeMouse ? { x: sMouseX, y: sMouseY, op: sMouseOp } : null;

            const cols = Math.ceil(W / CELL) | 0;
            const RGB_BASE = `rgb(${CR},${CG},${CB})`;

            // ── Physics ────────────────────────────────────────────────────────
            for (let i = 0; i < NODE_COUNT; i++) {
                const n = nodes[i];
                let mfi = 0;

                if (mouse) {
                    const dx = n.x - mouse.x, dy = n.y - mouse.y;

                    // Fast rough distance check (Manhattan distance) before expensive multiplication
                    if (Math.abs(dx) + Math.abs(dy) < MOUSE_RADIUS * 1.5) {
                        const d2 = dx * dx + dy * dy;
                        if (d2 < MOUSE_RADIUS * MOUSE_RADIUS && d2 > 0.01) {
                            const dist = Math.sqrt(d2);
                            mfi = (1 - dist / MOUSE_RADIUS) * mouse.op;
                            if (dist < INNER_RADIUS) {
                                const f = Math.pow(1 - dist / INNER_RADIUS, 2) * REPEL_F * mouse.op;
                                n.vx += (dx / dist) * f; n.vy += (dy / dist) * f;
                            } else {
                                const t = (dist - INNER_RADIUS) / (MOUSE_RADIUS - INNER_RADIUS);
                                const f = (1 - t) * ATTRACT_F * mouse.op;
                                n.vx -= (dx / dist) * f; n.vy -= (dy / dist) * f;
                            }
                        }
                    }
                }
                mf[i] = mfi;

                n.vx *= 0.990; n.vy *= 0.990;
                const spd = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
                const mx = DRIFT_SPEED * 2.5;
                if (spd > mx) { n.vx = (n.vx / spd) * mx; n.vy = (n.vy / spd) * mx; }
                n.x += n.vx * dtF; n.y += n.vy * dtF;
                if (n.x < -80) n.x = W + 80; else if (n.x > W + 80) n.x = -80;
                if (n.y < -80) n.y = H + 80; else if (n.y > H + 80) n.y = -80;
            }

            // ── Mouse spotlight ─────────────────────────────────────────────────
            ctx.fillStyle = RGB_BASE;
            ctx.strokeStyle = RGB_BASE;

            if (mouse) {
                const sr = MOUSE_RADIUS * 1.2; // Spotlight un poco más amplio
                const g0 = ctx.createRadialGradient(mouse.x, mouse.y, INNER_RADIUS * 0.2, mouse.x, mouse.y, sr);
                g0.addColorStop(0, `rgba(${CR},${CG},${CB},${0.12 * mouse.op})`); // Más brillante en el centro
                g0.addColorStop(0.5, `rgba(${CR},${CG},${CB},${0.04 * mouse.op})`);
                g0.addColorStop(1, `rgba(${CR},${CG},${CB},0)`);
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y, sr, 0, Math.PI * 2);
                ctx.globalAlpha = 1;
                ctx.fillStyle = g0;
                ctx.fill();
                ctx.fillStyle = RGB_BASE; // Restore
            }

            // ── Build neighbors ─────────────────────────────────────────────────
            for (let i = 0; i < NODE_COUNT; i++) nbCount[i] = 0;
            edgeSeen.fill(0);
            const grid = buildGrid(cols);
            for (let i = 0; i < NODE_COUNT; i++) nbOffset[i] = i * NODE_COUNT;

            for (let i = 0; i < NODE_COUNT; i++) {
                const n = nodes[i];
                const cellX = Math.floor(n.x / CELL) | 0;
                const cellY = Math.floor(n.y / CELL) | 0;
                for (let ox = -1; ox <= 1; ox++) {
                    for (let oy = -1; oy <= 1; oy++) {
                        const bucket = grid[(cellX + ox) + (cellY + oy) * cols];
                        if (!bucket) continue;
                        for (const j of bucket) {
                            if (j <= i) continue;
                            const m = nodes[j];
                            const dist = Math.hypot(n.x - m.x, n.y - m.y);
                            if (dist >= MAX_LINK_DIST) continue;
                            edgeSeen[i * NODE_COUNT + j] = 1;
                            nbBuf[nbOffset[i] + nbCount[i]++] = j;
                            nbBuf[nbOffset[j] + nbCount[j]++] = i;
                        }
                    }
                }
            }

            // ── Triangles ───────────────────────────────────────────────────────
            const MAX_DEG = 10;
            ctx.fillStyle = RGB_BASE; // Set ONCE for triangles and nodes

            for (let i = 0; i < NODE_COUNT; i++) {
                const dI = Math.min(nbCount[i], MAX_DEG), oI = nbOffset[i];
                for (let a = 0; a < dI; a++) {
                    const j = nbBuf[oI + a];
                    const dJ = Math.min(nbCount[j], MAX_DEG), oJ = nbOffset[j];
                    for (let b = 0; b < dJ; b++) {
                        const k = nbBuf[oJ + b];
                        if (k <= i || k === j) continue;
                        const jkA = Math.min(j, k), jkB = Math.max(j, k);
                        if (!edgeSeen[jkA * NODE_COUNT + jkB]) continue;

                        let ta = i, tb = j, tc = k;
                        if (ta > tb) { const t = ta; ta = tb; tb = t; }
                        if (tb > tc) { const t = tb; tb = tc; tc = t; }
                        if (ta > tb) { const t = ta; ta = tb; tb = t; }
                        const triKey = (ta << 12) | (tb << 6) | tc;
                        if (triSeen[triKey]) continue;
                        triSeen[triKey] = 1;

                        const ni = nodes[ta], nj = nodes[tb], nk = nodes[tc];
                        const triMF = Math.max(mf[ta], mf[tb], mf[tc]);

                        // Center-fade: average position of triangle
                        const cx = (ni.x + nj.x + nk.x) / 3;
                        const cy = (ni.y + nj.y + nk.y) / 3;
                        const cMul = centerMul(cx, cy);

                        // HARD CLAMP: triangle never goes above 0.12
                        const triAlpha = Math.min((0.02 + triMF * 0.10) * cMul, 0.12);

                        ctx.globalAlpha = triAlpha;
                        ctx.beginPath();
                        ctx.moveTo(ni.x, ni.y); ctx.lineTo(nj.x, nj.y); ctx.lineTo(nk.x, nk.y);
                        ctx.fill(); // auto close
                    }
                }
            }
            triSeen.fill(0);

            // ── Edges ───────────────────────────────────────────────────────────
            ctx.strokeStyle = RGB_BASE; // Set ONCE for edges

            for (let i = 0; i < NODE_COUNT; i++) {
                const n = nodes[i], off = nbOffset[i];
                for (let a = 0; a < nbCount[i]; a++) {
                    const j = nbBuf[off + a];
                    if (j <= i) continue;
                    const m = nodes[j];
                    const dist = Math.hypot(n.x - m.x, n.y - m.y);
                    const fade = 1 - dist / MAX_LINK_DIST;
                    const eMF = Math.max(mf[i], mf[j]);

                    // Center-fade: midpoint of edge
                    const mx2 = (n.x + m.x) * 0.5, my2 = (n.y + m.y) * 0.5;
                    const cMul = centerMul(mx2, my2);

                    // HARD CLAMP: edge alpha never above 0.55
                    const alpha = Math.min(fade * (0.30 + eMF * 3.0) * cMul, 0.55);
                    const lw = 0.6 + eMF * 1.0;

                    ctx.globalAlpha = alpha;
                    ctx.lineWidth = lw;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y);
                    ctx.stroke();
                }
            }

            // ── Nodes ───────────────────────────────────────────────────────────
            for (let i = 0; i < NODE_COUNT; i++) {
                const n = nodes[i];
                const mfi = mf[i];
                const cMul = centerMul(n.x, n.y);

                // Accelerated halo: 2 overlapping low-alpha circles instead of 1 gradient
                if (mfi > 0.01) {
                    const hR = n.r * (3 + mfi * 4);
                    const hAlpha = Math.min(mfi * 0.35 * cMul, 0.25);

                    ctx.globalAlpha = hAlpha * 0.6;
                    ctx.beginPath(); ctx.arc(n.x, n.y, hR * 0.4, 0, Math.PI * 2); ctx.fill();

                    ctx.globalAlpha = hAlpha * 0.25;
                    ctx.beginPath(); ctx.arc(n.x, n.y, hR, 0, Math.PI * 2); ctx.fill();
                }

                // Node dot
                const dotAlpha = Math.min((n.op + mfi * 0.3) * cMul, 0.70);
                ctx.globalAlpha = dotAlpha;
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r * (1 + mfi * 0.6), 0, Math.PI * 2);
                ctx.fill();
            }

            rafRef.current = requestAnimationFrame(draw);
        };

        rafRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafRef.current);
            ro.disconnect();
            parent.removeEventListener('mousemove', onMove);
            parent.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden
        />
    );
};

export default NetworkCanvas;
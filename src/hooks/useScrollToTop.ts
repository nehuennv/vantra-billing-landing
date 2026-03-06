import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resets scroll position to the top on every route change.
 * Works with Lenis smooth scroll — uses instant scroll to avoid
 * the user seeing the previous page's scroll position during
 * the Framer Motion page transition.
 */
export function useScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        // Instant reset — no smooth interpolation during page transitions
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname]);
}

import { create } from 'zustand';

interface ContactState {
    isOpen: boolean;
    preselectedService: string | null;
    openModal: (serviceSlug?: string) => void;
    closeModal: () => void;
}

export const useContactStore = create<ContactState>((set) => ({
    isOpen: false,
    preselectedService: null,

    // Abre el modal y opcionalmente pre-selecciona un servicio
    openModal: (serviceSlug?: string) => set({
        isOpen: true,
        preselectedService: serviceSlug || null
    }),

    // Cierra el modal y limpia el estado para el próximo uso
    closeModal: () => set({
        isOpen: false,
        preselectedService: null
    }),
}));

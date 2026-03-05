// src/context/ContactModalContext.tsx
import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface ContactModalContextProps {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
    preselectedService: string;
    setPreselectedService: (serviceName: string) => void;
}

const ContactModalContext = createContext<ContactModalContextProps | undefined>(undefined);

export const ContactModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [preselectedService, setPreselectedService] = useState('');

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    return (
        <ContactModalContext.Provider
            value={{ isOpen, openModal, closeModal, preselectedService, setPreselectedService }}
        >
            {children}
            {/* Usually the true modal could render here or be inside Layout observing UseContactModal states: */}
            {/* {isOpen && <ContactModal onClose={closeModal} selectedService={preselectedService} />} */}
        </ContactModalContext.Provider>
    );
};

export const useContactModal = () => {
    const context = useContext(ContactModalContext);
    if (!context) {
        throw new Error('useContactModal must be used within a ContactModalProvider');
    }
    return context;
};

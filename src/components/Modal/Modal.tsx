import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const previousActiveElement = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!isOpen) return;

        previousActiveElement.current = document.activeElement as HTMLElement;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
                return;
            }

            // Native Focus Trap Implementation
            if (e.key === 'Tab' && modalRef.current) {
                const focusables = modalRef.current.querySelectorAll<HTMLElement>(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (focusables.length === 0) return;

                const first = focusables[0];
                const last = focusables[focusables.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        modalRef.current?.focus();

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            previousActiveElement.current?.focus();
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return createPortal(
        <div className="ds-modal-backdrop" onClick={onClose}>
            <div
                ref={modalRef}
                className="ds-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="ds-modal-title"
                tabIndex={-1}
                onClick={(e) => e.stopPropagation()}
            >
                <header className="ds-modal__header">
                    <h2 id="ds-modal-title" className="ds-modal__title">{title}</h2>
                    <button className="ds-modal__close" onClick={onClose} aria-label="Close Modal">✕</button>
                </header>
                <div className="ds-modal__body">{children}</div>
            </div>
        </div>,
        document.body
    );
};
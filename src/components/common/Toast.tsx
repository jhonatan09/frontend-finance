
import { useEffect } from 'react';

interface ToastProps {
    message: string;
    onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            onClose();
        }, 4000);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [message, onClose]);

    return (
        <div
            className="toast toast-success"
            role="status"
            aria-live="polite"
        >
            <span className="toast-icon" aria-hidden="true">
                ✓
            </span>

            <p>{message}</p>

            <button
                type="button"
                className="toast-close"
                onClick={onClose}
                aria-label="Fechar notificação"
            >
                ×
            </button>
        </div>
    );
}

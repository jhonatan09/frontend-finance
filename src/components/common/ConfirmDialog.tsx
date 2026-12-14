
interface ConfirmDialogProps {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isLoading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmDialog({
    title,
    message,
    confirmLabel = 'Excluir',
    cancelLabel = 'Cancelar',
    isLoading = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <div className="confirm-dialog-overlay">
            <section
                className="confirm-dialog"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
                aria-describedby="confirm-dialog-message"
            >
                <div className="confirm-dialog-icon" aria-hidden="true">
                    !
                </div>

                <div className="confirm-dialog-content">
                    <h2 id="confirm-dialog-title">{title}</h2>
                    <p id="confirm-dialog-message">{message}</p>
                </div>

                <div className="confirm-dialog-actions">
                    <button
                        type="button"
                        className="confirm-dialog-cancel"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        {cancelLabel}
                    </button>

                    <button
                        type="button"
                        className="confirm-dialog-confirm"
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Excluindo...' : confirmLabel}
                    </button>
                </div>
            </section>
        </div>
    );
}

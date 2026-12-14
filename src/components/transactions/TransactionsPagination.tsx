
import type { TransactionPagination } from '../../types/transaction';

interface TransactionsPaginationProps {
    pagination: TransactionPagination;
    onPageChange: (page: number) => void;
}

export function TransactionsPagination({
    pagination,
    onPageChange,
}: TransactionsPaginationProps) {
    return (
        <div className="transactions-pagination">
            <span>
                Página {pagination.page} de {pagination.totalPages}
            </span>

            <div>
                <button
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => onPageChange(pagination.page - 1)}
                >
                    Anterior
                </button>

                <button
                    type="button"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => onPageChange(pagination.page + 1)}
                >
                    Próxima
                </button>
            </div>
        </div>
    );
}


import type { Transaction } from '../../types/transaction';

interface TransactionsTableProps {
    transactions: Transaction[];
    getCategoryName: (categoryId: string) => string;
    onEdit: (transaction: Transaction) => void;
    onDelete: (transaction: Transaction) => void;
}

function formatCurrency(amount: string): string {
    return Number(amount).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });
}

function formatDate(date: string): string {
    return date.slice(0, 10).split('-').reverse().join('/');
}

export function TransactionsTable({
    transactions,
    getCategoryName,
    onEdit,
    onDelete,
}: TransactionsTableProps) {
    return (
        <div className="transactions-table-wrapper">
            <table className="transactions-table">
                <thead>
                    <tr>
                        <th>Descrição</th>
                        <th>Categoria</th>
                        <th>Data</th>
                        <th>Tipo</th>
                        <th className="amount-column">Valor</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {transactions.map((transaction) => (
                        <tr key={transaction.id}>
                            <td>{transaction.description}</td>

                            <td>
                                {getCategoryName(transaction.categoryId)}
                            </td>

                            <td>{formatDate(transaction.date)}</td>

                            <td>
                                <span
                                    className={`transaction-type ${transaction.type === 'INCOME'
                                            ? 'transaction-income'
                                            : 'transaction-expense'
                                        }`}
                                >
                                    {transaction.type === 'INCOME'
                                        ? 'Receita'
                                        : 'Despesa'}
                                </span>
                            </td>

                            <td
                                className={`amount-column ${transaction.type === 'INCOME'
                                        ? 'income-value'
                                        : 'expense-value'
                                    }`}
                            >
                                {formatCurrency(transaction.amount)}
                            </td>

                            <td>
                                <div className="transaction-row-actions">
                                    <button
                                        type="button"
                                        className="transaction-edit-button"
                                        onClick={() => onEdit(transaction)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        className="transaction-delete-button"
                                        onClick={() => onDelete(transaction)}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

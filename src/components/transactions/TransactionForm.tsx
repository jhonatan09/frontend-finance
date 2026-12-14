
import { useEffect, useState, type FormEvent } from 'react';

import type { Category } from '../../types/category';
import type {
    CreateTransactionData,
    Transaction,
    TransactionType,
} from '../../types/transaction';

interface TransactionFormProps {
    categories: Category[];
    transaction?: Transaction | null;
    isSubmitting: boolean;
    error?: string;
    onSubmit: (data: CreateTransactionData) => void;
    onCancel: () => void;
}

interface TransactionFormValues {
    description: string;
    amount: string;
    categoryId: string;
    date: string;
    type: TransactionType;
}

function getTodayDate(): string {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000,
    );

    return localDate.toISOString().slice(0, 10);
}

function getInitialValues(
    transaction?: Transaction | null,
): TransactionFormValues {
    return {
        description: transaction?.description ?? '',
        amount: transaction?.amount ?? '',
        categoryId: transaction?.categoryId ?? '',
        date: transaction?.date.slice(0, 10) ?? getTodayDate(),
        type: transaction?.type ?? 'EXPENSE',
    };
}

export function TransactionForm({
    categories,
    transaction,
    isSubmitting,
    error,
    onSubmit,
    onCancel,
}: TransactionFormProps) {
    const [formData, setFormData] = useState<TransactionFormValues>(
        () => getInitialValues(transaction),
    );

    const [validationError, setValidationError] = useState('');

    useEffect(() => {
        setFormData(getInitialValues(transaction));
        setValidationError('');
    }, [transaction]);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setValidationError('');

        const amount = Number(formData.amount);

        if (!formData.description.trim()) {
            setValidationError('Informe a descrição da transação.');
            return;
        }

        if (!Number.isFinite(amount) || amount <= 0) {
            setValidationError('Informe um valor maior que zero.');
            return;
        }

        if (!formData.categoryId) {
            setValidationError('Selecione uma categoria.');
            return;
        }

        if (!formData.date) {
            setValidationError('Informe a data da transação.');
            return;
        }

        onSubmit({
            description: formData.description.trim(),
            amount,
            categoryId: formData.categoryId,
            date: formData.date,
            type: formData.type,
        });
    }

    return (
        <form className="transaction-form" onSubmit={handleSubmit}>
            <div className="transaction-form-heading">
                <h2>{transaction ? 'Editar transação' : 'Nova transação'}</h2>
                <p>
                    {transaction
                        ? 'Atualize as informações da transação.'
                        : 'Preencha os dados para registrar uma transação.'}
                </p>
            </div>

            <div className="form-group">
                <label htmlFor="transaction-description">Descrição</label>
                <input
                    id="transaction-description"
                    type="text"
                    placeholder="Ex.: Pagamento de fornecedor"
                    value={formData.description}
                    onChange={(event) =>
                        setFormData((current) => ({
                            ...current,
                            description: event.target.value,
                        }))
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="transaction-amount">Valor (R$)</label>
                <input
                    id="transaction-amount"
                    type="number"
                    placeholder="0,00"
                    min="0.01"
                    step="0.01"
                    value={formData.amount}
                    onChange={(event) =>
                        setFormData((current) => ({
                            ...current,
                            amount: event.target.value,
                        }))
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="transaction-category">Categoria</label>
                <select
                    id="transaction-category"
                    value={formData.categoryId}
                    onChange={(event) =>
                        setFormData((current) => ({
                            ...current,
                            categoryId: event.target.value,
                        }))
                    }
                    required
                >
                    <option value="">Selecione uma categoria</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="transaction-date">Data</label>
                <input
                    id="transaction-date"
                    type="date"
                    value={formData.date}
                    onChange={(event) =>
                        setFormData((current) => ({
                            ...current,
                            date: event.target.value,
                        }))
                    }
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="transaction-type">Tipo de transação</label>
                <select
                    id="transaction-type"
                    value={formData.type}
                    onChange={(event) =>
                        setFormData((current) => ({
                            ...current,
                            type: event.target.value as TransactionType,
                        }))
                    }
                >
                    <option value="INCOME">Receita</option>
                    <option value="EXPENSE">Despesa</option>
                </select>
            </div>

            {(validationError || error) && (
                <p className="form-error" role="alert">
                    {validationError || error}
                </p>
            )}

            <div className="transaction-form-actions">
                <button
                    type="button"
                    className="transaction-cancel-button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="transaction-submit-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? 'Salvando...'
                        : transaction
                            ? 'Salvar alterações'
                            : 'Cadastrar transação'}
                </button>
            </div>
        </form>
    );
}


import { useCallback, useState } from 'react';

import { TransactionForm } from '../components/transactions/TransactionForm';
import { TransactionFilters } from '../components/transactions/TransactionFilters';
import { TransactionsTable } from '../components/transactions/TransactionsTable';
import { TransactionsPagination } from '../components/transactions/TransactionsPagination';

import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Toast } from '../components/common/Toast';

import { useTransactions } from '../hooks/useTransactions';

import {
    createTransaction,
    deleteTransaction,
    updateTransaction,
} from '../services/transactions.service';

import type {
    CreateTransactionData,
    Transaction,
} from '../types/transaction';

export function Transactions() {
    const {
        transactions,
        categories,
        pagination,
        filters,
        isLoading,
        error,
        categoriesError,
        handleFilterChange,
        handleApplyFilters,
        handleClearFilters,
        handlePageChange,
        refreshAfterSave,
        refreshAfterDelete,
        getCategoryName,
    } = useTransactions();

    const [showForm, setShowForm] = useState(false);
    const [editingTransaction, setEditingTransaction] =
        useState<Transaction | null>(null);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState('');

    const [pendingDeletionTransaction, setPendingDeletionTransaction] =
        useState<Transaction | null>(null);

    const [deletingTransactionId, setDeletingTransactionId] =
        useState<string | null>(null);

    const [deleteError, setDeleteError] = useState('');
    const [toastMessage, setToastMessage] = useState('');

    const handleCloseToast = useCallback(() => {
        setToastMessage('');
    }, []);

    function handleCreateClick() {
        setEditingTransaction(null);
        setFormError('');
        setShowForm(true);
    }

    function handleEditClick(transaction: Transaction) {
        setEditingTransaction(transaction);
        setFormError('');
        setShowForm(true);
    }

    function handleCloseForm() {
        if (isSubmitting) return;

        setShowForm(false);
        setEditingTransaction(null);
        setFormError('');
    }

    async function handleFormSubmit(data: CreateTransactionData) {
        const isCreating = !editingTransaction;

        setIsSubmitting(true);
        setFormError('');

        try {
            if (editingTransaction) {
                await updateTransaction(editingTransaction.id, data);
                setToastMessage('Transação atualizada com sucesso.');
            } else {
                await createTransaction(data);
                setToastMessage('Transação cadastrada com sucesso.');
            }

            setShowForm(false);
            setEditingTransaction(null);
            refreshAfterSave(isCreating);
        } catch {
            setFormError(
                editingTransaction
                    ? 'Não foi possível atualizar a transação.'
                    : 'Não foi possível cadastrar a transação.',
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleDeleteClick(transaction: Transaction) {
        setDeleteError('');
        setPendingDeletionTransaction(transaction);
    }

    function handleCancelDelete() {
        if (deletingTransactionId) return;

        setPendingDeletionTransaction(null);
    }

    async function handleConfirmDelete() {
        if (!pendingDeletionTransaction) return;

        const transactionId = pendingDeletionTransaction.id;

        setDeletingTransactionId(transactionId);
        setDeleteError('');

        try {
            await deleteTransaction(transactionId);

            setPendingDeletionTransaction(null);
            setToastMessage('Transação excluída com sucesso.');

            refreshAfterDelete();
        } catch {
            setDeleteError('Não foi possível excluir a transação.');
            setPendingDeletionTransaction(null);
        } finally {
            setDeletingTransactionId(null);
        }
    }

    return (
        <main className="transactions-page">
            <div className="page-intro">
                <div>
                    <span className="section-eyebrow">
                        GESTÃO FINANCEIRA
                    </span>
                    <h1>Transações</h1>
                    <p>Gerencie suas receitas e despesas.</p>
                </div>

                <button
                    type="button"
                    className="transactions-new-button"
                    onClick={handleCreateClick}
                >
                    + Nova transação
                </button>
            </div>

            {categoriesError && (
                <div
                    className="transactions-feedback transactions-error"
                    role="alert"
                >
                    {categoriesError}
                </div>
            )}

            <TransactionFilters
                categories={categories}
                filters={filters}
                onFilterChange={handleFilterChange}
                onApply={handleApplyFilters}
                onClear={handleClearFilters}
            />

            <section className="transactions-section">
                <div className="section-heading">
                    <div>
                        <h2>Histórico de transações</h2>
                        <p>
                            {pagination.total} registro(s) encontrado(s)
                        </p>
                    </div>
                </div>

                {deleteError && (
                    <div
                        className="transactions-feedback transactions-error"
                        role="alert"
                    >
                        {deleteError}
                    </div>
                )}

                {isLoading ? (
                    <div className="transactions-feedback">
                        Carregando transações...
                    </div>
                ) : error ? (
                    <div className="transactions-feedback transactions-error">
                        {error}
                    </div>
                ) : transactions.length === 0 ? (
                    <div className="transactions-feedback">
                        Nenhuma transação encontrada.
                    </div>
                ) : (
                    <>
                        <TransactionsTable
                            transactions={transactions}
                            getCategoryName={getCategoryName}
                            onEdit={handleEditClick}
                            onDelete={handleDeleteClick}
                        />

                        <TransactionsPagination
                            pagination={pagination}
                            onPageChange={handlePageChange}
                        />
                    </>
                )}
            </section>

            {showForm && (
                <div className="transaction-form-overlay">
                    <div
                        className="transaction-form-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="transaction-form-title"
                    >
                        <TransactionForm
                            key={editingTransaction?.id ?? 'new'}
                            categories={categories}
                            transaction={editingTransaction}
                            isSubmitting={isSubmitting}
                            error={formError}
                            onSubmit={handleFormSubmit}
                            onCancel={handleCloseForm}
                        />
                    </div>
                </div>
            )}

            {pendingDeletionTransaction && (
                <ConfirmDialog
                    title="Excluir transação?"
                    message={`Tem certeza que deseja excluir a transação "${pendingDeletionTransaction.description}"? Essa ação não poderá ser desfeita.`}
                    confirmLabel="Excluir transação"
                    isLoading={
                        deletingTransactionId ===
                        pendingDeletionTransaction.id
                    }
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                />
            )}

            {toastMessage && (
                <Toast
                    message={toastMessage}
                    onClose={handleCloseToast}
                />
            )}
        </main>
    );
}

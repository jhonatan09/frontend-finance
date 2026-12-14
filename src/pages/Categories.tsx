
import { useCallback, useEffect, useState } from 'react';

import {
    CategoryForm,
    type CategoryFormData,
} from '../components/categories/CategoryForm';

import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { Toast } from '../components/common/Toast';

import {
    createCategory,
    deleteCategory,
    getCategories,
    updateCategory,
} from '../services/categories.service';

import type {
    Category,
    CreateCategoryData,
} from '../types/category';

export function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingCategory, setEditingCategory] =
        useState<Category | null>(null);

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [formError, setFormError] = useState<string>('');

    const [deletingCategoryId, setDeletingCategoryId] =
        useState<string | null>(null);

    const [pendingDeletionCategory, setPendingDeletionCategory] =
        useState<Category | null>(null);

    const [deleteError, setDeleteError] = useState<string>('');
    const [refreshKey, setRefreshKey] = useState<number>(0);

    const [toastMessage, setToastMessage] = useState<string>('');

    const handleCloseToast = useCallback((): void => {
        setToastMessage('');
    }, []);

    useEffect(() => {
        async function loadCategories() {
            setIsLoading(true);
            setError('');

            try {
                const data = await getCategories();
                setCategories(data);
            } catch {
                setError('Não foi possível carregar as categorias.');
            } finally {
                setIsLoading(false);
            }
        }

        loadCategories();
    }, [refreshKey]);

    function handleCreateClick() {
        setEditingCategory(null);
        setFormError('');
        setShowForm(true);
    }

    function handleEditClick(category: Category) {
        setEditingCategory(category);
        setFormError('');
        setShowForm(true);
    }

    function handleCloseForm() {
        if (isSubmitting) return;

        setShowForm(false);
        setEditingCategory(null);
        setFormError('');
    }

    async function handleFormSubmit(data: CategoryFormData) {
        setIsSubmitting(true);
        setFormError('');

        try {
            if (editingCategory) {
                await updateCategory(editingCategory.id, data);
                setToastMessage('Categoria atualizada com sucesso.');
            } else {
                const createData: CreateCategoryData = {
                    name: data.name,
                    ...(data.description
                        ? { description: data.description }
                        : {}),
                };

                await createCategory(createData);
                setToastMessage('Categoria cadastrada com sucesso.');
            }

            setShowForm(false);
            setEditingCategory(null);
            setRefreshKey((current) => current + 1);
        } catch {
            setFormError(
                editingCategory
                    ? 'Não foi possível atualizar a categoria.'
                    : 'Não foi possível cadastrar a categoria.',
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function handleDeleteClick(category: Category) {
        setDeleteError('');
        setPendingDeletionCategory(category);
    }

    function handleCancelDelete() {
        if (deletingCategoryId) return;

        setPendingDeletionCategory(null);
    }

    async function handleConfirmDelete() {
        if (!pendingDeletionCategory) return;

        const categoryId = pendingDeletionCategory.id;

        setDeletingCategoryId(categoryId);
        setDeleteError('');

        try {
            await deleteCategory(categoryId);

            setPendingDeletionCategory(null);
            setToastMessage('Categoria excluída com sucesso.');
            setRefreshKey((current) => current + 1);
        } catch {
            setDeleteError(
                'Não foi possível excluir a categoria. Verifique se ela está vinculada a alguma transação.',
            );

            setPendingDeletionCategory(null);
        } finally {
            setDeletingCategoryId(null);
        }
    }

    return (
        <main className="categories-page">
            <div className="page-intro">
                <div>
                    <span className="section-eyebrow">
                        GESTÃO FINANCEIRA
                    </span>
                    <h1>Categorias</h1>
                    <p>Organize suas receitas e despesas por categoria.</p>
                </div>

                <button
                    type="button"
                    className="category-new-button"
                    onClick={handleCreateClick}
                >
                    + Nova categoria
                </button>
            </div>

            <section className="categories-section">
                <div className="section-heading">
                    <div>
                        <h2>Minhas categorias</h2>
                        <p>
                            {categories.length} categoria(s) cadastrada(s)
                        </p>
                    </div>
                </div>

                {deleteError && (
                    <div
                        className="categories-feedback categories-error"
                        role="alert"
                    >
                        {deleteError}
                    </div>
                )}

                {isLoading ? (
                    <div className="categories-feedback">
                        Carregando categorias...
                    </div>
                ) : error ? (
                    <div className="categories-feedback categories-error">
                        {error}
                    </div>
                ) : categories.length === 0 ? (
                    <div className="categories-feedback">
                        Nenhuma categoria cadastrada.
                    </div>
                ) : (
                    <div className="categories-table-wrapper">
                        <table className="categories-table">
                            <thead>
                                <tr>
                                    <th>Nome</th>
                                    <th>Descrição</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map((category) => (
                                    <tr key={category.id}>
                                        <td className="category-name">
                                            {category.name}
                                        </td>

                                        <td className="category-description">
                                            {category.description || '—'}
                                        </td>

                                        <td>
                                            <div className="category-row-actions">
                                                <button
                                                    type="button"
                                                    className="category-edit-button"
                                                    onClick={() =>
                                                        handleEditClick(category)
                                                    }
                                                >
                                                    Editar
                                                </button>

                                                <button
                                                    type="button"
                                                    className="category-delete-button"
                                                    onClick={() =>
                                                        handleDeleteClick(category)
                                                    }
                                                    disabled={
                                                        deletingCategoryId ===
                                                        category.id
                                                    }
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
                )}
            </section>

            {showForm && (
                <div className="category-form-overlay">
                    <div
                        className="category-form-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="category-form-title"
                    >
                        <CategoryForm
                            key={editingCategory?.id ?? 'new'}
                            category={editingCategory}
                            isSubmitting={isSubmitting}
                            error={formError}
                            onSubmit={handleFormSubmit}
                            onCancel={handleCloseForm}
                        />
                    </div>
                </div>
            )}

            {pendingDeletionCategory && (
                <ConfirmDialog
                    title="Excluir categoria?"
                    message={`Tem certeza que deseja excluir a categoria "${pendingDeletionCategory.name}"? Essa ação não poderá ser desfeita.`}
                    confirmLabel="Excluir categoria"
                    isLoading={
                        deletingCategoryId === pendingDeletionCategory.id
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

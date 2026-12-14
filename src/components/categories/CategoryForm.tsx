
import { useEffect, useState, type FormEvent } from 'react';

import type { Category } from '../../types/category';

export interface CategoryFormData {
    name: string;
    description: string | null;
}

interface CategoryFormProps {
    category?: Category | null;
    isSubmitting: boolean;
    error?: string;
    onSubmit: (data: CategoryFormData) => void;
    onCancel: () => void;
}

export function CategoryForm({
    category,
    isSubmitting,
    error,
    onSubmit,
    onCancel,
}: CategoryFormProps) {
    const [name, setName] = useState(category?.name ?? '');
    const [description, setDescription] = useState(
        category?.description ?? '',
    );
    const [validationError, setValidationError] = useState('');

    useEffect(() => {
        setName(category?.name ?? '');
        setDescription(category?.description ?? '');
        setValidationError('');
    }, [category]);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setValidationError('');

        const normalizedName = name.trim();

        if (!normalizedName) {
            setValidationError('Informe o nome da categoria.');
            return;
        }

        onSubmit({
            name: normalizedName,
            description: description.trim() || null,
        });
    }

    return (
        <form className="category-form" onSubmit={handleSubmit}>
            <div className="category-form-heading">
                <h2 id="category-form-title">
                    {category ? 'Editar categoria' : 'Nova categoria'}
                </h2>

                <p>
                    {category
                        ? 'Atualize as informações da categoria.'
                        : 'Preencha os dados para cadastrar uma categoria.'}
                </p>
            </div>

            <div className="form-group">
                <label htmlFor="category-name">Nome</label>

                <input
                    id="category-name"
                    type="text"
                    placeholder="Ex.: Fornecedor"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="category-description">
                    Descrição
                    <span> (opcional)</span>
                </label>

                <textarea
                    id="category-description"
                    rows={4}
                    placeholder="Descreva a finalidade desta categoria..."
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />
            </div>

            {(validationError || error) && (
                <p className="form-error" role="alert">
                    {validationError || error}
                </p>
            )}

            <div className="category-form-actions">
                <button
                    type="button"
                    className="category-cancel-button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="category-submit-button"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? 'Salvando...'
                        : category
                            ? 'Salvar alterações'
                            : 'Cadastrar categoria'}
                </button>
            </div>
        </form>
    );
}

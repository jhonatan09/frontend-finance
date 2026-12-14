
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import {
    CategoryForm,
    type CategoryFormData,
} from './CategoryForm';

import type { Category } from '../../types/category';

const category: Category = {
    id: 'category-1',
    name: 'Fornecedor',
    description: 'Despesas com fornecedores',
    userId: 'user-1',
};

describe('CategoryForm', () => {
    it('deve exibir os campos do formulário', () => {
        render(
            <CategoryForm
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Nova categoria' }),
        ).toBeInTheDocument();

        expect(screen.getByLabelText('Nome')).toBeInTheDocument();

        expect(
            screen.getByLabelText(/descrição/i),
        ).toBeInTheDocument();

        expect(
            screen.getByRole('button', {
                name: 'Cadastrar categoria',
            }),
        ).toBeInTheDocument();
    });

    it('deve enviar o nome tratado e descrição null quando estiver vazia', async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn<(data: CategoryFormData) => void>();

        render(
            <CategoryForm
                isSubmitting={false}
                onSubmit={onSubmit}
                onCancel={vi.fn()}
            />,
        );

        await user.type(
            screen.getByLabelText('Nome'),
            '  Alimentação  ',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Cadastrar categoria',
            }),
        );

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith({
            name: 'Alimentação',
            description: null,
        });
    });

    it('deve preencher os campos ao editar uma categoria', () => {
        render(
            <CategoryForm
                category={category}
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Editar categoria' }),
        ).toBeInTheDocument();

        expect(screen.getByLabelText('Nome')).toHaveValue('Fornecedor');

        expect(
            screen.getByLabelText(/descrição/i),
        ).toHaveValue('Despesas com fornecedores');

        expect(
            screen.getByRole('button', {
                name: 'Salvar alterações',
            }),
        ).toBeInTheDocument();
    });

    it('deve atualizar os campos quando a categoria selecionada mudar', async () => {
        const updatedCategory: Category = {
            id: 'category-2',
            name: 'Transporte',
            description: 'Despesas de deslocamento',
            userId: 'user-1',
        };

        const { rerender } = render(
            <CategoryForm
                key={category.id}
                category={category}
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        rerender(
            <CategoryForm
                key={updatedCategory.id}
                category={updatedCategory}
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(screen.getByLabelText('Nome')).toHaveValue('Transporte');

        expect(
            screen.getByLabelText(/descrição/i),
        ).toHaveValue('Despesas de deslocamento');
    });
});

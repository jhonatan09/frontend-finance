
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { TransactionFilters } from './TransactionFilters';

import type { Category } from '../../types/category';

const categories: Category[] = [
    {
        id: 'category-1',
        name: 'Fornecedor',
        description: 'Despesas com fornecedores',
        userId: 'user-1',
    },
    {
        id: 'category-2',
        name: 'Alimentação',
        description: null,
        userId: 'user-1',
    },
];

const filters = {
    type: '',
    categoryId: '',
    startDate: '',
    endDate: '',
};

describe('TransactionFilters', () => {
    it('deve exibir todos os campos de filtro', () => {
        render(
            <TransactionFilters
                categories={categories}
                filters={filters}
                onFilterChange={vi.fn()}
                onApply={vi.fn()}
                onClear={vi.fn()}
            />,
        );

        expect(screen.getByLabelText('Tipo')).toBeInTheDocument();
        expect(screen.getByLabelText('Categoria')).toBeInTheDocument();
        expect(screen.getByLabelText('Data inicial')).toBeInTheDocument();
        expect(screen.getByLabelText('Data final')).toBeInTheDocument();
    });

    it('deve exibir as categorias disponíveis', () => {
        render(
            <TransactionFilters
                categories={categories}
                filters={filters}
                onFilterChange={vi.fn()}
                onApply={vi.fn()}
                onClear={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('option', { name: 'Fornecedor' }),
        ).toBeInTheDocument();

        expect(
            screen.getByRole('option', { name: 'Alimentação' }),
        ).toBeInTheDocument();
    });

    it('deve comunicar alterações nos filtros', async () => {
        const user = userEvent.setup();
        const onFilterChange = vi.fn();

        render(
            <TransactionFilters
                categories={categories}
                filters={filters}
                onFilterChange={onFilterChange}
                onApply={vi.fn()}
                onClear={vi.fn()}
            />,
        );

        await user.selectOptions(
            screen.getByLabelText('Tipo'),
            'EXPENSE',
        );

        await user.selectOptions(
            screen.getByLabelText('Categoria'),
            'category-1',
        );

        await user.type(
            screen.getByLabelText('Data inicial'),
            '2026-12-01',
        );

        expect(onFilterChange).toHaveBeenCalledWith('type', 'EXPENSE');
        expect(onFilterChange).toHaveBeenCalledWith(
            'categoryId',
            'category-1',
        );
        expect(onFilterChange).toHaveBeenCalledWith(
            'startDate',
            '2026-12-01',
        );
    });

    it('deve chamar onApply ao clicar em Filtrar', async () => {
        const user = userEvent.setup();
        const onApply = vi.fn();

        render(
            <TransactionFilters
                categories={categories}
                filters={filters}
                onFilterChange={vi.fn()}
                onApply={onApply}
                onClear={vi.fn()}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Filtrar' }),
        );

        expect(onApply).toHaveBeenCalledTimes(1);
    });

    it('deve chamar onClear ao clicar em Limpar', async () => {
        const user = userEvent.setup();
        const onClear = vi.fn();

        render(
            <TransactionFilters
                categories={categories}
                filters={filters}
                onFilterChange={vi.fn()}
                onApply={vi.fn()}
                onClear={onClear}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Limpar' }),
        );

        expect(onClear).toHaveBeenCalledTimes(1);
    });
});

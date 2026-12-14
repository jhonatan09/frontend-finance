
import { describe, it, expect, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { TransactionForm } from './TransactionForm';

import type { Category } from '../../types/category';
import type {
    CreateTransactionData,
    Transaction,
} from '../../types/transaction';

const categories: Category[] = [
    {
        id: 'category-1',
        name: 'Fornecedor',
        description: 'Despesas com fornecedores',
        userId: 'user-1',
    },
];

const transaction: Transaction = {
    id: 'transaction-1',
    description: 'Pagamento de fornecedor',
    amount: '1250.50',
    categoryId: 'category-1',
    date: '2026-12-14T00:00:00.000Z',
    type: 'EXPENSE',
    userId: 'user-1',
};

describe('TransactionForm', () => {
    it('deve exibir os campos e as categorias disponíveis', () => {
        render(
            <TransactionForm
                categories={categories}
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Nova transação' }),
        ).toBeInTheDocument();

        expect(screen.getByLabelText('Descrição')).toBeInTheDocument();
        expect(screen.getByLabelText('Valor (R$)')).toBeInTheDocument();
        expect(screen.getByLabelText('Categoria')).toBeInTheDocument();
        expect(screen.getByLabelText('Data')).toBeInTheDocument();

        expect(
            screen.getByRole('option', { name: 'Fornecedor' }),
        ).toBeInTheDocument();
    });

    it('deve enviar os dados normalizados ao cadastrar uma transação', async () => {
        const user = userEvent.setup();

        const onSubmit = vi.fn<
            (data: CreateTransactionData) => void
        >();

        render(
            <TransactionForm
                categories={categories}
                isSubmitting={false}
                onSubmit={onSubmit}
                onCancel={vi.fn()}
            />,
        );

        await user.type(
            screen.getByLabelText('Descrição'),
            '  Pagamento de fornecedor  ',
        );

        await user.type(
            screen.getByLabelText('Valor (R$)'),
            '250.75',
        );

        await user.selectOptions(
            screen.getByLabelText('Categoria'),
            'category-1',
        );

        fireEvent.change(screen.getByLabelText('Data'), {
            target: { value: '2026-12-14' },
        });

        await user.selectOptions(
            screen.getByLabelText('Tipo de transação'),
            'INCOME',
        );

        await user.click(
            screen.getByRole('button', {
                name: 'Cadastrar transação',
            }),
        );

        expect(onSubmit).toHaveBeenCalledTimes(1);

        expect(onSubmit).toHaveBeenCalledWith({
            description: 'Pagamento de fornecedor',
            amount: 250.75,
            categoryId: 'category-1',
            date: '2026-12-14',
            type: 'INCOME',
        });
    });

    it('deve preencher os campos ao editar uma transação', () => {
        render(
            <TransactionForm
                categories={categories}
                transaction={transaction}
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Editar transação' }),
        ).toBeInTheDocument();

        expect(screen.getByLabelText('Descrição')).toHaveValue(
            'Pagamento de fornecedor',
        );

        expect(screen.getByLabelText('Valor (R$)')).toHaveValue(1250.5);

        expect(screen.getByLabelText('Categoria')).toHaveValue(
            'category-1',
        );

        expect(screen.getByLabelText('Data')).toHaveValue('2026-12-14');

        expect(screen.getByLabelText('Tipo de transação')).toHaveValue(
            'EXPENSE',
        );
    });

    it('deve chamar onCancel ao cancelar o formulário', async () => {
        const user = userEvent.setup();
        const onCancel = vi.fn();

        render(
            <TransactionForm
                categories={categories}
                isSubmitting={false}
                onSubmit={vi.fn()}
                onCancel={onCancel}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Cancelar' }),
        );

        expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('deve desabilitar os botões durante o salvamento', () => {
        render(
            <TransactionForm
                categories={categories}
                isSubmitting
                onSubmit={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('button', { name: 'Salvando...' }),
        ).toBeDisabled();

        expect(
            screen.getByRole('button', { name: 'Cancelar' }),
        ).toBeDisabled();
    });
});

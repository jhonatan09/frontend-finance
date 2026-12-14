
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ConfirmDialog } from './ConfirmDialog';

describe('ConfirmDialog', () => {
    it('deve exibir o título e a mensagem', () => {
        render(
            <ConfirmDialog
                title="Excluir categoria?"
                message="Deseja realmente excluir esta categoria?"
                onConfirm={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('heading', {
                name: 'Excluir categoria?',
            }),
        ).toBeInTheDocument();

        expect(
            screen.getByText('Deseja realmente excluir esta categoria?'),
        ).toBeInTheDocument();
    });

    it('deve chamar onConfirm ao clicar no botão de confirmação', async () => {
        const user = userEvent.setup();
        const onConfirm = vi.fn();

        render(
            <ConfirmDialog
                title="Excluir transação?"
                message="Deseja realmente excluir esta transação?"
                onConfirm={onConfirm}
                onCancel={vi.fn()}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Excluir' }),
        );

        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('deve chamar onCancel ao clicar em cancelar', async () => {
        const user = userEvent.setup();
        const onCancel = vi.fn();

        render(
            <ConfirmDialog
                title="Excluir categoria?"
                message="Deseja realmente excluir esta categoria?"
                onConfirm={vi.fn()}
                onCancel={onCancel}
            />,
        );

        await user.click(
            screen.getByRole('button', { name: 'Cancelar' }),
        );

        expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it('deve desabilitar os botões durante o carregamento', () => {
        render(
            <ConfirmDialog
                title="Excluir transação?"
                message="Excluindo transação..."
                isLoading
                onConfirm={vi.fn()}
                onCancel={vi.fn()}
            />,
        );

        expect(
            screen.getByRole('button', { name: 'Excluindo...' }),
        ).toBeDisabled();

        expect(
            screen.getByRole('button', { name: 'Cancelar' }),
        ).toBeDisabled();
    });
});

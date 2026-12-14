
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen, fireEvent } from '@testing-library/react';

import { Toast } from './Toast';

describe('Toast', () => {
    afterEach(() => {
        cleanup();
        vi.useRealTimers();
    });

    it('deve exibir a mensagem de sucesso', () => {
        render(
            <Toast
                message="Transação cadastrada com sucesso."
                onClose={vi.fn()}
            />,
        );

        expect(screen.getByRole('status')).toBeInTheDocument();

        expect(
            screen.getByText('Transação cadastrada com sucesso.'),
        ).toBeInTheDocument();
    });

    it('deve chamar onClose ao clicar no botão de fechar', () => {
        const onClose = vi.fn();

        render(
            <Toast
                message="Categoria cadastrada com sucesso."
                onClose={onClose}
            />,
        );

        fireEvent.click(
            screen.getByRole('button', {
                name: 'Fechar notificação',
            }),
        );

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('deve fechar automaticamente após quatro segundos', () => {
        vi.useFakeTimers();

        const onClose = vi.fn();

        render(
            <Toast
                message="Transação excluída com sucesso."
                onClose={onClose}
            />,
        );

        act(() => {
            vi.advanceTimersByTime(3999);
        });

        expect(onClose).not.toHaveBeenCalled();

        act(() => {
            vi.advanceTimersByTime(1);
        });

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('deve cancelar o temporizador quando o componente desmontar', () => {
        vi.useFakeTimers();

        const onClose = vi.fn();

        const { unmount } = render(
            <Toast
                message="Categoria atualizada com sucesso."
                onClose={onClose}
            />,
        );

        unmount();

        act(() => {
            vi.advanceTimersByTime(4000);
        });

        expect(onClose).not.toHaveBeenCalled();
    });
});

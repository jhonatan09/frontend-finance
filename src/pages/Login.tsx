import { useState } from 'react';
import type { FormEvent } from 'react';

import { isAxiosError } from 'axios';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError(null);
        setIsSubmitting(true);

        try {
            await login({ email, password });
            navigate('/dashboard', { replace: true });
        } catch (error: unknown) {
            if (isAxiosError<{ message?: string | string[] }>(error)) {
                const apiMessage = error.response?.data?.message;

                setError(
                    Array.isArray(apiMessage)
                        ? apiMessage.join(', ')
                        : apiMessage ?? 'Não foi possível realizar o login.',
                );
            } else {
                setError('Ocorreu um erro inesperado. Tente novamente.');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <header className="auth-header">
                    <h1>Finance Control</h1>
                    <p>Gestão financeira corporativa</p>
                </header>

                <div className="auth-form-header">
                    <h2>Bem-vindo de volta</h2>
                    <p>Acesse sua conta para continuar.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Senha</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Digite sua senha"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    {error && (
                        <div className="form-error" role="alert">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                <footer className="auth-footer">
                    <p>
                        Ainda não possui conta?{' '}
                        <Link to="/register">Criar conta</Link>
                    </p>
                </footer>
            </section>
        </main>
    );
}
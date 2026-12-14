import { useState } from 'react';
import type { FormEvent } from 'react';

import { isAxiosError } from 'axios';
import { Link } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

export function Register() {
    const { register } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isRegistered, setIsRegistered] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError(null);
        setIsSubmitting(true);

        try {
            await register({ name, email, password });
            setIsRegistered(true);
        } catch (error: unknown) {
            if (isAxiosError<{ message?: string | string[] }>(error)) {
                const apiMessage = error.response?.data?.message;

                setError(
                    Array.isArray(apiMessage)
                        ? apiMessage.join(', ')
                        : apiMessage ?? 'Não foi possível realizar o cadastro.',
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

                {isRegistered ? (
                    <div className="auth-success">
                        <h2>Cadastro realizado!</h2>
                        <p>
                            Sua conta foi criada com sucesso. Agora você já pode acessar
                            a plataforma.
                        </p>
                        <Link to="/login" className="auth-button">
                            Ir para o login
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="auth-form-header">
                            <h2>Criar sua conta</h2>
                            <p>Preencha os dados para começar.</p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Nome</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Seu nome completo"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    autoComplete="name"
                                    required
                                />
                            </div>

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
                                    placeholder="Crie uma senha"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    autoComplete="new-password"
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
                                {isSubmitting ? 'Criando conta...' : 'Criar conta'}
                            </button>
                        </form>

                        <footer className="auth-footer">
                            <p>
                                Já possui uma conta? <Link to="/login">Entrar</Link>
                            </p>
                        </footer>
                    </>
                )}
            </section>
        </main>
    );
}
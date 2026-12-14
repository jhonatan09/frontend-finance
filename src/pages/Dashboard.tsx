import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { isAxiosError } from 'axios';

import { getDashboard } from '../services/dashboard.service';

import type {
    DashboardFilters,
    DashboardResponse,
} from '../types/dashboard';

function getLocalDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function getCurrentMonthRange(): DashboardFilters {
    const today = new Date();

    const firstDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        1,
    );

    return {
        startDate: getLocalDate(firstDay),
        endDate: getLocalDate(today),
    };
}

function formatCurrency(value: string): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(Number(value));
}

function getErrorMessage(error: unknown): string {
    if (isAxiosError<{ message?: string | string[] }>(error)) {
        const message = error.response?.data?.message;

        if (Array.isArray(message)) {
            return message.join(', ');
        }

        return message ?? 'Não foi possível carregar o dashboard.';
    }

    return 'Ocorreu um erro inesperado ao carregar o dashboard.';
}

export function Dashboard() {
    const [filters, setFilters] = useState<DashboardFilters>(
        getCurrentMonthRange,
    );

    const [appliedFilters, setAppliedFilters] =
        useState<DashboardFilters>(getCurrentMonthRange);

    const [dashboard, setDashboard] =
        useState<DashboardResponse | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isActive = true;

        async function loadDashboard() {
            try {
                const data = await getDashboard(appliedFilters);

                if (isActive) {
                    setDashboard(data);
                    setError(null);
                }
            } catch (error: unknown) {
                if (isActive) {
                    setError(getErrorMessage(error));
                }
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        }

        void loadDashboard();

        return () => {
            isActive = false;
        };
    }, [appliedFilters]);

    function handleFilterSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (
            filters.startDate &&
            filters.endDate &&
            filters.startDate > filters.endDate
        ) {
            setError('A data inicial não pode ser posterior à data final.');
            return;
        }

        setError(null);
        setIsLoading(true);
        setAppliedFilters({ ...filters });
    }

    return (
        <section className="dashboard-page">
            <div className="page-intro">
                <div>
                    <span className="section-eyebrow">VISÃO GERAL</span>
                    <h1>Resumo financeiro</h1>
                    <p>
                        Acompanhe o desempenho financeiro da sua empresa.
                    </p>
                </div>
            </div>

            <form
                className="dashboard-filters"
                onSubmit={handleFilterSubmit}
            >
                <div className="form-group">
                    <label htmlFor="startDate">Data inicial</label>
                    <input
                        id="startDate"
                        type="date"
                        value={filters.startDate ?? ''}
                        onChange={(event) =>
                            setFilters((current) => ({
                                ...current,
                                startDate: event.target.value,
                            }))
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="endDate">Data final</label>
                    <input
                        id="endDate"
                        type="date"
                        value={filters.endDate ?? ''}
                        onChange={(event) =>
                            setFilters((current) => ({
                                ...current,
                                endDate: event.target.value,
                            }))
                        }
                    />
                </div>

                <button
                    type="submit"
                    className="dashboard-filter-button"
                    disabled={isLoading}
                >
                    Aplicar período
                </button>
            </form>

            {error && (
                <div className="dashboard-error" role="alert">
                    <p>{error}</p>

                    <button
                        type="button"
                        onClick={() => {
                            setError(null);
                            setIsLoading(true);
                            setAppliedFilters({ ...appliedFilters });
                        }}
                    >
                        Tentar novamente
                    </button>
                </div>
            )}

            {isLoading ? (
                <div className="dashboard-loading">
                    Carregando indicadores financeiros...
                </div>
            ) : dashboard ? (
                <>
                    <div className="dashboard-summary-grid">
                        <article className="summary-card">
                            <span className="summary-label">Saldo atual</span>

                            <strong className="summary-value">
                                {formatCurrency(dashboard.currentBalance)}
                            </strong>

                            <span className="summary-description">
                                Resultado acumulado
                            </span>
                        </article>

                        <article className="summary-card">
                            <span className="summary-label">Total de entradas</span>

                            <strong className="summary-value income-value">
                                {formatCurrency(dashboard.totalIncome)}
                            </strong>

                            <span className="summary-description">
                                No período selecionado
                            </span>
                        </article>

                        <article className="summary-card">
                            <span className="summary-label">Total de saídas</span>

                            <strong className="summary-value expense-value">
                                {formatCurrency(dashboard.totalExpenses)}
                            </strong>

                            <span className="summary-description">
                                No período selecionado
                            </span>
                        </article>
                    </div>

                    <section className="dashboard-section">
                        <div className="section-heading">
                            <div>
                                <h2>Maiores despesas por categoria</h2>
                                <p>
                                    Categorias com maior volume de saídas no período.
                                </p>
                            </div>

                            <span className="section-tag">TOP 3</span>
                        </div>

                        {dashboard.topExpenseCategories.length > 0 ? (
                            <div className="expense-category-list">
                                {dashboard.topExpenseCategories.map(
                                    (category, index) => (
                                        <article
                                            className="expense-category-item"
                                            key={category.categoryId}
                                        >
                                            <div className="category-position">
                                                {index + 1}
                                            </div>

                                            <div className="category-details">
                                                <strong>{category.categoryName}</strong>
                                                <span>Volume de despesas</span>
                                            </div>

                                            <strong className="category-total">
                                                {formatCurrency(category.totalExpenses)}
                                            </strong>
                                        </article>
                                    ),
                                )}
                            </div>
                        ) : (
                            <div className="dashboard-empty">
                                Nenhuma despesa encontrada neste período.
                            </div>
                        )}
                    </section>
                </>
            ) : (
                !error && (
                    <div className="dashboard-empty">
                        Não foi possível carregar os indicadores.
                    </div>
                )
            )}
        </section>
    );
}
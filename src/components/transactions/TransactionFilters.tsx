
import type { Category } from '../../types/category';

interface TransactionFiltersProps {
    categories: Category[];
    filters: {
        type: string;
        categoryId: string;
        startDate: string;
        endDate: string;
    };
    onFilterChange: (
        field: 'type' | 'categoryId' | 'startDate' | 'endDate',
        value: string,
    ) => void;
    onApply: () => void;
    onClear: () => void;
}

export function TransactionFilters({
    categories,
    filters,
    onFilterChange,
    onApply,
    onClear,
}: TransactionFiltersProps) {
    return (
        <section className="transactions-filters">
            <div className="form-group">
                <label htmlFor="type">Tipo</label>
                <select
                    id="type"
                    value={filters.type}
                    onChange={(event) =>
                        onFilterChange('type', event.target.value)
                    }
                >
                    <option value="">Todos</option>
                    <option value="INCOME">Receitas</option>
                    <option value="EXPENSE">Despesas</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="categoryId">Categoria</label>
                <select
                    id="categoryId"
                    value={filters.categoryId}
                    onChange={(event) =>
                        onFilterChange('categoryId', event.target.value)
                    }
                >
                    <option value="">Todas</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="startDate">Data inicial</label>
                <input
                    id="startDate"
                    type="date"
                    value={filters.startDate}
                    onChange={(event) =>
                        onFilterChange('startDate', event.target.value)
                    }
                />
            </div>

            <div className="form-group">
                <label htmlFor="endDate">Data final</label>
                <input
                    id="endDate"
                    type="date"
                    value={filters.endDate}
                    onChange={(event) =>
                        onFilterChange('endDate', event.target.value)
                    }
                />
            </div>

            <div className="transactions-filter-actions">
                <button
                    type="button"
                    className="transactions-filter-button"
                    onClick={onApply}
                >
                    Filtrar
                </button>

                <button
                    type="button"
                    className="transactions-clear-button"
                    onClick={onClear}
                >
                    Limpar
                </button>
            </div>
        </section>
    );
}

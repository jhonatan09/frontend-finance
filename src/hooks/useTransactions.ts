import { useCallback, useEffect, useState } from "react";

import { getCategories } from "../services/categories.service";
import { getTransactions } from "../services/transactions.service";

import type { Category } from "../types/category";

import type {
  Transaction,
  TransactionFilters,
  TransactionPagination,
  TransactionType,
} from "../types/transaction";

interface TransactionFilterValues {
  type: string;
  categoryId: string;
  startDate: string;
  endDate: string;
}

const INITIAL_FILTERS: TransactionFilterValues = {
  type: "",
  categoryId: "",
  startDate: "",
  endDate: "",
};

const INITIAL_PAGINATION: TransactionPagination = {
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [pagination, setPagination] =
    useState<TransactionPagination>(INITIAL_PAGINATION);

  const [filters, setFilters] =
    useState<TransactionFilterValues>(INITIAL_FILTERS);

  const [appliedFilters, setAppliedFilters] = useState<TransactionFilters>({});

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadCategories() {
      try {
        const data = await getCategories();

        if (isActive) {
          setCategories(data);
          setCategoriesError("");
        }
      } catch {
        if (isActive) {
          setCategoriesError("Não foi possível carregar as categorias.");
        }
      }
    }

    loadCategories();

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    let isActive = true;

    async function loadTransactions() {
      setIsLoading(true);
      setError("");

      try {
        const response = await getTransactions({
          page: pagination.page,
          limit: pagination.limit,
          ...appliedFilters,
        });

        if (isActive) {
          setTransactions(response.data);
          setPagination(response.meta);
        }
      } catch {
        if (isActive) {
          setError("Não foi possível carregar as transações.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadTransactions();

    return () => {
      isActive = false;
    };
  }, [pagination.page, pagination.limit, appliedFilters, refreshKey]);

  const handleFilterChange = (
    field: keyof TransactionFilterValues,
    value: string,
  ) => {
    setFilters((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleApplyFilters = () => {
    const nextFilters: TransactionFilters = {
      ...(filters.type && {
        type: filters.type as TransactionType,
      }),
      ...(filters.categoryId && {
        categoryId: filters.categoryId,
      }),
      ...(filters.startDate && {
        startDate: filters.startDate,
      }),
      ...(filters.endDate && {
        endDate: filters.endDate,
      }),
    };

    setPagination((current) => ({
      ...current,
      page: 1,
    }));

    setAppliedFilters(nextFilters);
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
    setAppliedFilters({});

    setPagination((current) => ({
      ...current,
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setPagination((current) => ({
      ...current,
      page,
    }));
  };

  const refreshTransactions = useCallback(() => {
    setRefreshKey((current) => current + 1);
  }, []);

  const resetToFirstPage = () => {
    setPagination((current) => ({
      ...current,
      page: 1,
    }));
  };

  const refreshAfterSave = (clearFilters = false) => {
    if (clearFilters) {
      setFilters(INITIAL_FILTERS);
      setAppliedFilters({});
    }

    setPagination((current) => ({
      ...current,
      page: 1,
    }));

    refreshTransactions();
  };

  const refreshAfterDelete = () => {
    if (transactions.length === 1 && pagination.page > 1) {
      setPagination((current) => ({
        ...current,
        page: current.page - 1,
      }));
    } else {
      refreshTransactions();
    }
  };

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((category) => category.id === categoryId)?.name ??
      "Categoria não encontrada"
    );
  };

  return {
    transactions,
    categories,
    pagination,
    filters,
    isLoading,
    error,
    categoriesError,

    handleFilterChange,
    handleApplyFilters,
    handleClearFilters,
    handlePageChange,

    refreshTransactions,
    refreshAfterSave,
    refreshAfterDelete,
    resetToFirstPage,

    getCategoryName,
  };
}

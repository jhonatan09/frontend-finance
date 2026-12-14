
import { useState } from 'react';

import type { ReactNode } from 'react';

import { AuthContext } from './auth-context';

import api, { TOKEN_STORAGE_KEY } from '../services/api';

import type {
    AuthResponse,
    LoginCredentials,
    RegisterData,
    User,
} from '../types/auth';

const USER_STORAGE_KEY = 'finance_user';

interface AuthProviderProps {
    children: ReactNode;
}

function isStoredUser(value: unknown): value is User {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const user = value as Record<string, unknown>;

    return (
        typeof user.id === 'string' &&
        typeof user.name === 'string' &&
        typeof user.email === 'string'
    );
}

function getInitialUser(): User | null {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    const storedUser = localStorage.getItem(USER_STORAGE_KEY);

    if (!storedToken || !storedUser) {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(USER_STORAGE_KEY);

        return null;
    }

    try {
        const parsedUser: unknown = JSON.parse(storedUser);

        if (isStoredUser(parsedUser)) {
            return parsedUser;
        }
    } catch {
        // Dados armazenados inválidos serão removidos abaixo.
    }

    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);

    return null;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(getInitialUser);

    async function login(credentials: LoginCredentials): Promise<void> {
        const response = await api.post<AuthResponse>(
            '/auth/login',
            credentials,
        );

        const { access_token, user: authenticatedUser } = response.data;

        localStorage.setItem(TOKEN_STORAGE_KEY, access_token);

        localStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify(authenticatedUser),
        );

        setUser(authenticatedUser);
    }

    async function register(data: RegisterData): Promise<User> {
        const response = await api.post<User>('/auth/register', data);

        return response.data;
    }

    function logout(): void {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(USER_STORAGE_KEY);

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading: false,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

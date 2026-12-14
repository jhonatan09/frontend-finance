import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import type { ReactNode } from 'react';

import api, { TOKEN_STORAGE_KEY } from '../services/api';

import type {
    AuthResponse,
    LoginCredentials,
    RegisterData,
    User,
} from '../types/auth';

const USER_STORAGE_KEY = 'finance_user';

interface AuthContextData {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    register: (data: RegisterData) => Promise<User>;
    logout: () => void;
}

interface AuthProviderProps {
    children: ReactNode;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
        const storedUser = localStorage.getItem(USER_STORAGE_KEY);

        if (storedToken && storedUser) {
            try {
                setUser(JSON.parse(storedUser) as User);
            } catch {
                localStorage.removeItem(TOKEN_STORAGE_KEY);
                localStorage.removeItem(USER_STORAGE_KEY);
            }
        } else {
            localStorage.removeItem(TOKEN_STORAGE_KEY);
            localStorage.removeItem(USER_STORAGE_KEY);
        }

        setIsLoading(false);
    }, []);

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
                isLoading,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextData {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth deve ser utilizado dentro de AuthProvider.');
    }

    return context;
}
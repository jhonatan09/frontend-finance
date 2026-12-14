import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

const pageTitles: Record<string, string> = {
    '/dashboard': 'Dashboard',
    '/transactions': 'Transações',
    '/categories': 'Categorias',
};

export function AppLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const pageTitle = pageTitles[location.pathname] ?? 'Finance Control';

    function handleLogout() {
        logout();
        navigate('/login', { replace: true });
    }

    return (
        <div className="app-layout">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="brand-symbol">F</div>
                    <div>
                        <h1>Finance Control</h1>
                        <span>Gestão financeira</span>
                    </div>
                </div>

                <nav className="sidebar-nav" aria-label="Menu principal">
                    <span className="nav-section-title">MENU PRINCIPAL</span>

                    <NavLink
                        to="/dashboard"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        }
                    >
                        <span className="nav-indicator" />
                        Dashboard
                    </NavLink>

                    <NavLink
                        to="/transactions"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        }
                    >
                        <span className="nav-indicator" />
                        Transações
                    </NavLink>

                    <NavLink
                        to="/categories"
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        }
                    >
                        <span className="nav-indicator" />
                        Categorias
                    </NavLink>
                </nav>

                <div className="sidebar-bottom">
                    <div className="sidebar-user">
                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
                        </div>

                        <div className="user-info">
                            <strong>{user?.name ?? 'Usuário'}</strong>
                            <span>{user?.email}</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Sair da plataforma
                    </button>
                </div>
            </aside>

            <div className="app-main">
                <header className="app-header">
                    <div>
                        <span className="header-context">GESTÃO FINANCEIRA</span>
                        <h2>{pageTitle}</h2>
                    </div>

                    <span className="header-user">
                        Olá, {user?.name?.split(' ')[0] ?? 'Usuário'}
                    </span>
                </header>

                <main className="app-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
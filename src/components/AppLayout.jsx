import { NavLink, Outlet, useNavigate} from "react-router-dom";
import { useAuth } from '../contexts/AuthContext';

const links = [
    { to: '/', label: 'Dashboard', end: true },
    { to: '/clientes/novo', label: 'Cadastrar cliente' },
    { to: '/usuarios/novo', label: 'cadastrar usuário'},
]

export default function AppLayout() {
    const { logout } = useAuth()
    const navigate = useNavigate()
    
    function handleLogout() {
        sair()
        navigate('/login', {replace: true})
    }

    return (
        <div clasName="min-h-screen bg-slate-50 lg:flex">
            <aside className="flex w-full flex-col border-b border-slate-200 bg-white lg:min-h-screen lg:w-64 lg:border-b-0 leg:border-r">
                <div className="flex items-center gap-3 px-5 lg:px-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-x1 bg-[#1B313F] text-sm font-bold text-white">
                        TG
                    </span>
                    <div>
                        <p className="font-bold test-slate-900">TeleGestão</p>
                        <p className="text-xs text-salte-500">Sistema de Gestão de Serviços</p>
                    </div>
                </div>

                <nav
                    aria-label="Menu principal"
                    className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-1 lg:flex-col lg:px-3"
                >
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) =>
                                `whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                                isActive
                                     ? 'bg-sky-50 text-sky-800'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                                }`
                             }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="hidden border-t border-slate-200 p-4 lg:block">
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full rounded-lg px-3 py-2.5text-left text-sm font-medium text-slate-600 hover:bg-slate-100"
                    >
                        Sairda conta
                    </button>
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="px-5 pb-4 text-left text-sm font-medium text-slate-500 lg:hidden"
                >
                    Sair
                </button>"
            </aside>

            <main className="min-w-0 flex-1 p-4 sm>p-6 lg:p-8">
                <div className="mx-auto w-full max-w-7x1">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
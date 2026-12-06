import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/authContextState'

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/cadastro-clientes', label: 'Cadastrar cliente' },
  { to: '/cadastro-usuarios', label: 'Cadastrar usuário' },
  { to: '/ordens-servico', label: 'Ordens de serviço'},
]

export default function AppLayout() {
  const { sair } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    sair()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <aside className="flex w-full flex-col border-b border-slate-200 bg-white lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
        <div className="flex items-center gap-3 px-5 py-5 lg:px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B313F] text-sm font-bold text-white">
            TG
          </span>
          <div>
            <p className="font-bold text-slate-900">TeleGestão</p>
            <p className="text-xs text-slate-500">Sistema de Gestão de Serviços</p>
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

        <button
          type="button"
          onClick={handleLogout}
          className="px-5 pb-4 text-left text-sm font-medium text-slate-500 hover:text-slate-900 lg:border-t lg:border-slate-200 lg:py-4"
        >
          Sair da conta
        </button>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto w-full max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
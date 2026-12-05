import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/authContextState'

function PrivateRoute({ children }) {
    const { logado, usuario, sair } = useAuth()
    const navigate = useNavigate()

    if (!logado) {
        return <Navigate to="/login" replace />
    }

    if (usuario?.perfil !== 'ADMIN') {
        return (
            <main className="min-h-screen p-8">
                <h1 className="text-xl font-bold">Acesso restrito</h1>
                <p className="mt-2">
                    Esta aplicação é exclusiva para administradores.
                </p>
                <button
                    type="button"
                    className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-white"
                    onClick={() => {
                        sair()
                        navigate('/login', { replace: true })
                    }}
                >
                    Sair
                </button>
            </main>
        )
    }

    return children
}

export default PrivateRoute
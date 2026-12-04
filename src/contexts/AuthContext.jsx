import { createContext, useContext, useState } from 'react';
import { login as LoginApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [token, setToken] = useState(() => localStorage.getItem('token'));

    async function entrar(email, senha) {
        const novoToken = await LoginApi(email, senha);
        localStorage.setItem('token', novoToken);
        setToken(novoToken);
    }

    function sair() {
        localStorage.removeItem('token');
        setToken(null);
    }

    return (
        <AuthContext.Provider value={{ token, logado: !!token, entrar, sair }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
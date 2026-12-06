import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContextState";
import imagemLateral from '../assets/telegestao-imagem-institucional.png';
import imagemLogo from '../assets/telegestao-logo-transparente.png';
// Quando definir suas imagens em src/assets/, basta importar aqui e trocar o null:
// import logoImg from "../assets/logo.png";
// import bannerImg from "../assets/banner-login.png";
const LOGO_IMAGEM = imagemLogo;
const IMAGEM_LATERAL = imagemLateral;

export default function Login() {
    const navigate = useNavigate();
    const { entrar, logado } = useAuth();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState("");

    // Se já estiver autenticado, evita mostrar a tela de login novamente
    if (logado) {
        return <Navigate to="/" replace />;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setErro("");

        if (!email.trim() || !senha) {
            setErro("Preencha seu e-mail e sua senha para continuar.");
            return;
        }

        setCarregando(true);

        try {
            await entrar(email.trim(), senha);
            navigate("/", { replace: true });
        } catch (err) {
            setErro(err.message || "Não foi possível realizar o login.");
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-4xl bg-white rounded-2xl border border-[#E2E8F0] shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2">

                {/* Lado Esquerdo: Painel claro da marca / espaço reservado para imagem */}
                <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-[#F1F5F9] to-[#E0F2FE] p-10 border-r border-[#E2E8F0]">
                    <div className="flex items-center gap-3">
                        {LOGO_IMAGEM ? (
                            <img
                                src={LOGO_IMAGEM}
                                alt="Logo TeleGestão"
                                className="h-10 w-auto object-contain"
                            />
                        ) : (
                            <div className="h-10 w-10 rounded-xl bg-[#1B313F] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                                TG
                            </div>
                        )}
                        <span className="text-xl font-bold text-[#1B313F] tracking-tight">
                            TeleGestão
                        </span>
                    </div>

                    <div className="my-8 flex flex-col items-center justify-center text-center">
                        {IMAGEM_LATERAL ? (
                            <img
                                src={IMAGEM_LATERAL}
                                alt="Ilustração do sistema"
                                className="w-full max-h-64 object-contain rounded-xl"
                            />
                        ) : (
                            /* Placeholder elegante enquanto a imagem não é definida */
                            <div className="w-full h-56 rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white/70 flex flex-col items-center justify-center p-6 text-[#64748B]">
                                <svg
                                    className="w-12 h-12 mb-3 text-[#0284C7]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v13.5A1.5 1.5 0 003.75 21z"
                                    />
                                </svg>
                                <p className="text-sm font-semibold text-[#1B313F]">
                                    Painel de Gestão de Ordens de Serviço
                                </p>
                                <p className="text-xs mt-1 text-[#64748B]">
                                    Espaço reservado para a imagem institucional
                                </p>
                            </div>
                        )}
                    </div>

                    <p className="text-xs text-[#64748B]">
                        Controle de clientes, técnicos em campo e ordens de serviço em tempo real.
                    </p>
                </div>

                {/* Lado Direito: Formulário de Login */}
                <div className="p-8 sm:p-10 flex flex-col justify-center">
                    {/* Cabeçalho mobile (aparece em telas pequenas onde o painel esquerdo fica oculto) */}
                    <div className="flex lg:hidden items-center justify-center gap-3 mb-6">
                        {LOGO_IMAGEM ? (
                            <img
                                src={LOGO_IMAGEM}
                                alt="Logo TeleGestão"
                                className="h-11 w-auto object-contain"
                            />
                        ) : (
                            <div className="h-11 w-11 rounded-xl bg-[#1B313F] text-white flex items-center justify-center font-bold text-lg">
                                TG
                            </div>
                        )}
                        <span className="text-2xl font-bold text-[#1B313F]">
                            TeleGestão
                        </span>
                    </div>

                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-[#0F172A]">
                            Bem-vindo de volta
                        </h1>
                        <p className="text-sm text-[#64748B] mt-1">
                            Acesse o painel administrativo com suas credenciais
                        </p>
                    </div>

                    {erro && (
                        <div
                            role="alert"
                            className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#EF4444]"
                        >
                            {erro}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-[#0F172A] mb-1.5"
                            >
                                E-mail
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="seuemail@telegestao.com.br"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={carregando}
                                className="w-full h-11 px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] placeholder:text-[#64748B]/70 text-sm outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 disabled:bg-slate-50"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="senha"
                                className="block text-sm font-medium text-[#0F172A] mb-1.5"
                            >
                                Senha
                            </label>
                            <div className="relative">
                                <input
                                    id="senha"
                                    type={mostrarSenha ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="Digite sua senha"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    disabled={carregando}
                                    className="w-full h-11 pl-3.5 pr-16 rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] placeholder:text-[#64748B]/70 text-sm outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 disabled:bg-slate-50"
                                />
                                <button
                                    type="button"
                                    onClick={() => setMostrarSenha((prev) => !prev)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#0284C7] hover:text-[#1B313F] cursor-pointer"
                                >
                                    {mostrarSenha ? "Ocultar" : "Mostrar"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={carregando}
                            className="w-full h-11 mt-2 rounded-lg bg-[#1B313F] hover:bg-[#12222D] text-white font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {carregando ? (
                                <>
                                    <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                                    Entrando...
                                </>
                            ) : (
                                "Entrar"
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
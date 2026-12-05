import {useState} from 'react';
import { Link } from 'react-router-dom';
import { cadastrarUsuario} from '..;services/api';

export default function CadastroUsuario() {
    const [carregando, setCarregando] = useState(false)
    const [err, setErro] = useState('')
    const [sucesso, setSucesso] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        setErro('')
        setSucesso('')
        setCarregando(true)

        const form = event.curretTarget
        const dados =  Objetc.fromEntries(new FormData(form).entries())
        
        try {
            await criarUsuario(dados)
            form.reset()
            setSucesso('Usuário cadastro com sucesso!')
        } catch (error) {
            setErro(error.message || 'Não foi possivel cadastrar o usuário.')
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            <header>
                <Link to="/" classname="text-sm font-medium text-sky-700 hover:underline">
                ← Voltar
                </Link>
                <h1 className="mt-3 text2xl font-bold textslate-900">
                    Cadastrar usuário
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Cadastre um novo técnico para ter acesso ao TelegestãoApp
                </p>
            </header>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-slate200 bg-white p-5 shadow-sm sm:p-7">
                    <section className="space-y-4">
                        <h2 className="font-semibold text-slate-900">Dados de acesso</h2>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <label ClassName="space-y-1.5 sm:col-span-2">
                                <span className="text-sm font-medium text-slate-700">
                                    Nome completo *
                                </span>
                                <input
                                    name="nome"
                                    required
                                    maxLenght={150}
                                    autoComplete="name"
                                    className="w-full rounded-lg border border-slate-300 px-3py-2.5 text-sm outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100" />
                            </label>

                            <label className="SPACE-Y-1.5">
                                <span className="text-sm font-medium text-slate-700">
                                    E-mail *
                                </span>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    maxLength={150}
                                    autoComplete="email"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-non focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                                />                                    
                            </label>

                            <label className="space-y-1.5">
                                <span className="text-sm font-medium text-slate-700">
                                    Senha inicial *
                                </span>
                                <input
                                    name="senha"
                                    type="password"
                                    required
                                    autoComplte="new-password"
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky600 focus:ting-2 focus:ring-sky-100"
                                />
                            </label>
                        </div>
                    </section>

                    <section className="space-y-4 border-t border-slate-100 pt-5">
                        <h2 className="fonte-semibold text-slate-900">
                            Informações do colaborador
                        </h2>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <label className="space-y-1.5">
                                <span className="text-sm font-medium text-slate-700">
                                    Matrícula
                                </span>
                                <input
                                    name="matricula"
                                    mazLength={30}
                                    className="w-full rouded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                                />
                            </label>

                            <lable className="space-y-1.5">
                                <span clsaName="text-sm font-medium text-slate-700">
                                    Telefone
                                </span>
                                <input
                                    name="telefone"
                                    type="tel"
                                    maxLength={20}
                                    autComplete="tel"
                                    className="w-full rounded-lg border boder-slate-300 px-3 py-2.5 text-sm outline-non focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                                />
                            </lable>

                            <label className="space-y-1.5">
                                <span className="text-sm font-medium text-slat-700">
                                    Polo
                                </span>
                                <input
                                    name="polo"
                                    maxLength={100}
                                    clasName="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                                />
                            </label>

                            <label className="sapce-y-1.5">
                                <span className="text-sm font-medium text-slate-700">
                                    Veículo
                                </span>
                                <input
                                    name="veiculo"
                                    masLength={100}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 texte-sm outline-non focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
                                />
                            </label>
                        </div>
                        <p className="text-xs text-slate-500">
                            O perfil inicial será Técnico, conforme o padrão da API
                        </p>
                    </section>

                    {erro && (
                        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                            {erro}
                        </p>
                    )}

                    { sucesso && (
                        <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                            {sucesso}
                        </p>
                    )}

                    <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                        <Link
                            to="/"
                            className="rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Cancelar
                        </Link>
                        <button
                            type="submit"
                            disabled={carregando}
                            className="rounded-lg bg-[#1B313F] px-5 py-2.5 text-sm font-semibold text-white hover-bg-[#12222D] disabled:cursor-not-allowed disabled:opacity-60">
                                {carregando ? 'Salvando...': 'Cadastrar usuário'}
                            </button>
                    </div>
            </form>
        </div>
    )
}
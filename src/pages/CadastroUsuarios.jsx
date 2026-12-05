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
                        </div>
                    </section>
            </form>
        </div>
    )
}
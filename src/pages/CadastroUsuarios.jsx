import { useState } from 'react'
import { Link } from 'react-router-dom'
import { criarUsuario } from '../services/api.js'

const classeInput =
  'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100'

export default function CadastroUsuarios() {
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setErro('')
    setSucesso('')

    const form = event.currentTarget
    const dados = Object.fromEntries(new FormData(form).entries())
    setCarregando(true)

    try {
      await criarUsuario(dados)
      form.reset()
      setSucesso('Usuário técnico cadastrado com sucesso.')
    } catch (error) {
      setErro(error.message || 'Não foi possível cadastrar o usuário.')
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <Link
          to="/"
          className="text-sm font-medium text-sky-700 hover:underline"
        >
          ← Voltar ao painel
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Cadastrar usuário
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Cadastre um técnico para acessar o aplicativo TeleGestão.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <section className="space-y-4">
          <h2 className="font-semibold text-slate-900">Dados de acesso</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 sm:col-span-2">
              <span className="text-sm font-medium text-slate-700">
                Nome completo *
              </span>
              <input
                name="nome"
                required
                maxLength={191}
                autoComplete="name"
                className={classeInput}
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-sm font-medium text-slate-700">
                E-mail *
              </span>
              <input
                name="email"
                type="email"
                required
                maxLength={191}
                autoComplete="email"
                className={classeInput}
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
                autoComplete="new-password"
                className={classeInput}
              />
            </label>
          </div>
        </section>

        <section className="space-y-4 border-t border-slate-100 pt-5">
          <h2 className="font-semibold text-slate-900">
            Informações do técnico
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className="text-sm font-medium text-slate-700">
                Matrícula
              </span>
              <input
                name="matricula"
                maxLength={30}
                className={classeInput}
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-sm font-medium text-slate-700">
                Telefone
              </span>
              <input
                name="telefone"
                type="tel"
                maxLength={20}
                autoComplete="tel"
                className={classeInput}
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-sm font-medium text-slate-700">Polo</span>
              <input name="polo" maxLength={100} className={classeInput} />
            </label>

            <label className="space-y-1.5">
              <span className="text-sm font-medium text-slate-700">
                Veículo
              </span>
              <input name="veiculo" maxLength={100} className={classeInput} />
            </label>
          </div>
          <p className="text-xs text-slate-500">
            O perfil inicial será Técnico, conforme o padrão da API.
          </p>
        </section>

        {erro && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {erro}
          </p>
        )}

        {sucesso && (
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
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
            className="rounded-lg bg-[#1B313F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#12222D] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {carregando ? 'Salvando...' : 'Cadastrar usuário'}
          </button>
        </div>
      </form>
    </div>
  )
}

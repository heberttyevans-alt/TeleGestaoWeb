import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { criarOrdem, listarClientes, listarOrdens } from '../services/api.js'

const classeInput =
  'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100'

const statusOrdem = {
  aberto: { texto: 'Aberta', classe: 'bg-amber-50 text-amber-700' },
  andamento: { texto: 'Em andamento', classe: 'bg-sky-50 text-sky-700' },
  encerrado: { texto: 'Concluída', classe: 'bg-emerald-50 text-emerald-700' },
}

export default function OrdensServico() {
  const [clientes, setClientes] = useState([])
  const [ordens, setOrdens] = useState([])
  const [carregandoDados, setCarregandoDados] = useState(true)
  const [erroCarregamento, setErroCarregamento] = useState('')
  const [versaoCarga, setVersaoCarga] = useState(0)
  const [salvando, setSalvando] = useState(false)
  const [erroFormulario, setErroFormulario] = useState('')
  const [sucesso, setSucesso] = useState('')

  useEffect(() => {
    let ativo = true

    Promise.all([listarClientes(), listarOrdens()])
      .then(([clientesRecebidos, ordensRecebidas]) => {
        if (!ativo) return

        setClientes(clientesRecebidos)
        setOrdens(ordensRecebidas)
      })
      .catch((error) => {
        if (ativo) {
          setErroCarregamento(
            error.message || 'Não foi possível carregar os dados da página.',
          )
        }
      })
      .finally(() => {
        if (ativo) setCarregandoDados(false)
      })

    return () => {
      ativo = false
    }
  }, [versaoCarga])

  function atualizarLista() {
    setErroCarregamento('')
    setCarregandoDados(true)
    setVersaoCarga((versao) => versao + 1)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErroFormulario('')
    setSucesso('')

    const form = event.currentTarget
    const dados = Object.fromEntries(new FormData(form).entries())

    setSalvando(true)

    try {
      const novaOrdem = await criarOrdem(dados)

      setOrdens((atuais) => [
        novaOrdem,
        ...atuais.filter((ordem) => ordem.id !== novaOrdem.id),
      ])

      form.reset()
      setSucesso(
        `Ordem ${novaOrdem.numero} cadastrada e disponibilizada para os técnicos.`,
      )
    } catch (error) {
      setErroFormulario(
        error.message || 'Não foi possível cadastrar a ordem de serviço.',
      )
    } finally {
      setSalvando(false)
    }
  }

  if (carregandoDados) {
    return <p className="text-sm text-slate-500">Carregando ordens e clientes...</p>
  }

  if (erroCarregamento) {
    return (
      <div
        role="alert"
        className="space-y-4 rounded-xl border border-red-200 bg-red-50 p-5"
      >
        <p className="text-sm text-red-700">{erroCarregamento}</p>
        <button
          type="button"
          onClick={atualizarLista}
          className="rounded-lg bg-[#1B313F] px-4 py-2 text-sm font-semibold text-white hover:bg-[#12222D]"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <header>
        <Link
          to="/"
          className="text-sm font-medium text-sky-700 hover:underline"
        >
          ← Voltar ao painel
        </Link>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Ordens de serviço
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Registre solicitações e acompanhe as ordens cadastradas. Ordens novas
          são abertas para aparecerem no aplicativo dos técnicos.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Registrar ordem de serviço
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Os campos marcados com * são obrigatórios.
          </p>
        </div>

        {clientes.length === 0 ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-amber-800">
              Para registrar uma ordem, primeiro cadastre um cliente ativo.
            </p>
            <Link
              to="/cadastro-clientes"
              className="mt-3 inline-block text-sm font-semibold text-amber-900 underline"
            >
              Ir para cadastro de clientes
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Número da ordem *
                </span>
                <input
                  name="numero"
                  required
                  maxLength={30}
                  placeholder="Ex.: OS-2026-001"
                  className={classeInput}
                />
                <span className="block text-xs text-slate-500">
                  Use um número único para cada ordem.
                </span>
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Cliente *
                </span>
                <select
                  name="clienteId"
                  required
                  defaultValue=""
                  className={`${classeInput} bg-white`}
                >
                  <option value="" disabled>
                    Selecione um cliente
                  </option>
                  {clientes.map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.nome}
                      {cliente.documento ? ` — ${cliente.documento}` : ''}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Serviço solicitado *
                </span>
                <input
                  name="descricao"
                  required
                  maxLength={191}
                  placeholder="Descreva brevemente o serviço"
                  className={classeInput}
                />
              </label>

              <label className="space-y-1.5 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Endereço de atendimento *
                </span>
                <input
                  name="enderecoAtendimento"
                  required
                  maxLength={191}
                  placeholder="Rua, número, bairro, cidade"
                  className={classeInput}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Data agendada *
                </span>
                <input
                  name="dataAgendada"
                  type="date"
                  required
                  className={classeInput}
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-slate-700">
                  Horário agendado
                </span>
                <input
                  name="horarioAgendado"
                  type="time"
                  className={classeInput}
                />
              </label>

              <label className="space-y-1.5 sm:col-span-2">
                <span className="text-sm font-medium text-slate-700">
                  Observações
                </span>
                <textarea
                  name="observacoes"
                  rows={4}
                  placeholder="Informações adicionais para o técnico"
                  className={`${classeInput} resize-y`}
                />
              </label>
            </div>

            {erroFormulario && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {erroFormulario}
              </p>
            )}

            {sucesso && (
              <p
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              >
                {sucesso}
              </p>
            )}

            <div className="flex justify-end border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={salvando}
                className="rounded-lg bg-[#1B313F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#12222D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {salvando ? 'Salvando...' : 'Registrar ordem'}
              </button>
            </div>
          </form>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Ordens cadastradas
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {ordens.length} {ordens.length === 1 ? 'ordem' : 'ordens'}
            </p>
          </div>
          <button
            type="button"
            onClick={atualizarLista}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Atualizar lista
          </button>
        </div>

        {ordens.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
            Ainda não há ordens de serviço cadastradas.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-3 py-3 font-semibold">Número</th>
                  <th className="px-3 py-3 font-semibold">Serviço / cliente</th>
                  <th className="px-3 py-3 font-semibold">Agendamento</th>
                  <th className="px-3 py-3 font-semibold">Técnico</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ordens.map((ordem) => {
                  const status = statusOrdem[ordem.status] || {
                    texto: ordem.status,
                    classe: 'bg-slate-100 text-slate-700',
                  }

                  return (
                    <tr key={ordem.id}>
                      <td className="px-3 py-4 font-medium text-slate-900">
                        {ordem.numero}
                      </td>
                      <td className="px-3 py-4">
                        <p className="font-medium text-slate-800">
                          {ordem.servico}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {ordem.cliente}
                        </p>
                      </td>
                      <td className="px-3 py-4 text-slate-600">
                        {ordem.data || 'Sem data'}
                        {ordem.horario ? ` às ${ordem.horario}` : ''}
                      </td>
                      <td className="px-3 py-4 text-slate-600">
                        {ordem.tecnico?.nome || 'Aguardando técnico'}
                      </td>
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.classe}`}
                        >
                          {status.texto}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

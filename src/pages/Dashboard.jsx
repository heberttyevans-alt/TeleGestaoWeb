import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obterDashboard } from '../services/api.js'

const metricas = [
  {
    chave: 'pendentes',
    titulo: 'Ordens abertas',
    cor: 'bg-amber-500',
  },
  {
    chave: 'emAndamento',
    titulo: 'Em andamento',
    cor: 'bg-sky-600',
  },
  {
    chave: 'concluidas',
    titulo: 'Concluídas',
    cor: 'bg-emerald-600',
  },
]

function formatarDuracao(minutos) {
  if (minutos === null || minutos === undefined) {
    return 'Sem dados'
  }

  if (minutos < 60) {
    return `${minutos} min`
  }

  const horas = Math.floor(minutos / 60)
  const minutosRestantes = minutos % 60

  return minutosRestantes
    ? `${horas} h ${minutosRestantes} min`
    : `${horas} h`
}

function ListaOrdens({ titulo, ordens, vazia }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">{titulo}</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
          {ordens.length}
        </span>
      </div>

      {ordens.length === 0 ? (
        <p className="py-5 text-sm text-slate-500">{vazia}</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {ordens.slice(0, 5).map((ordem) => (
            <li
              key={ordem.id}
              className="flex flex-col gap-1 py-3 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-800">
                  {ordem.numero} · {ordem.servico}
                </p>
                <p className="mt-1 text-xs text-slate-500">{ordem.cliente}</p>
              </div>

              <span className="shrink-0 text-xs text-slate-500">
                {ordem.data || 'Sem data'}
                {ordem.horario ? ` · ${ordem.horario}` : ''}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function Dashboard() {
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true

    obterDashboard()
      .then((resultado) => {
        if (ativo) {
          setDados(resultado)
        }
      })
      .catch((error) => {
        if (ativo) {
          setErro(error.message || 'Não foi possível carregar o painel.')
        }
      })
      .finally(() => {
        if (ativo) {
          setCarregando(false)
        }
      })

    return () => {
      ativo = false
    }
  }, [])

  if (carregando) {
    return <p className="p-8 text-sm text-slate-500">Carregando seu painel...</p>
  }

  if (erro) {
    return (
      <p
        role="alert"
        className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
      >
        {erro}
      </p>
    )
  }

  const resumo = dados.metricas
  const totalOrdens =
    resumo.pendentes + resumo.emAndamento + resumo.concluidas

  return (
    <div className="space-y-7">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-sky-700">Visão geral</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {dados.saudacao}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Acompanhe as ordens de serviço e os indicadores da operação.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/cadastro-clientes"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cadastrar cliente
          </Link>
          <Link
            to="/cadastro-usuarios"
            className="rounded-lg bg-[#1B313F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#12222D]"
          >
            Cadastrar usuário
          </Link>
        </div>
      </header>

      <section
        aria-label="Indicadores das ordens de serviço"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metricas.map((metrica) => (
          <article
            key={metrica.chave}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {metrica.titulo}
              </p>
              <span className={`h-2.5 w-2.5 rounded-full ${metrica.cor}`} />
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              {resumo[metrica.chave]}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Ordens registradas para seu perfil
            </p>
          </article>
        ))}

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-slate-500">
            Tempo médio de conclusão
          </p>
          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            {formatarDuracao(resumo.tempoMedioMinutos)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Com base nas ordens concluídas
          </p>
        </article>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">Visão das ordens</h2>
              <p className="mt-1 text-sm text-slate-500">
                {totalOrdens} ordens no total
              </p>
            </div>
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
              {totalOrdens}
            </span>
          </div>

          <div className="mt-6 space-y-5">
            {metricas.map((metrica) => {
              const valor = resumo[metrica.chave]
              const proporcao = totalOrdens ? (valor / totalOrdens) * 100 : 0

              return (
                <div key={metrica.chave}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-600">{metrica.titulo}</span>
                    <span className="font-semibold text-slate-800">
                      {valor}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${metrica.cor}`}
                      style={{ width: `${proporcao}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-semibold text-slate-900">
            Próxima ordem aberta
          </h2>

          {dados.proximaOrdem ? (
            <div className="mt-5 rounded-xl bg-sky-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                {dados.proximaOrdem.numero}
              </p>
              <p className="mt-2 font-semibold text-slate-900">
                {dados.proximaOrdem.servico}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {dados.proximaOrdem.cliente}
              </p>
              <p className="mt-4 text-sm text-slate-600">
                {dados.proximaOrdem.data || 'Data não definida'}
                {dados.proximaOrdem.horario
                  ? ` às ${dados.proximaOrdem.horario}`
                  : ''}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {dados.proximaOrdem.endereco}
              </p>
            </div>
          ) : (
            <p className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
              Não há ordens abertas para exibir.
            </p>
          )}
        </article>
      </section>

      <section
        aria-label="Ordens recentes"
        className="grid gap-5 xl:grid-cols-3"
      >
        <ListaOrdens
          titulo="Abertas"
          ordens={dados.ordensPorStatus.aberto}
          vazia="Nenhuma ordem aberta."
        />
        <ListaOrdens
          titulo="Em andamento"
          ordens={dados.ordensPorStatus.andamento}
          vazia="Nenhuma ordem em andamento."
        />
        <ListaOrdens
          titulo="Concluídas"
          ordens={dados.ordensPorStatus.encerrado}
          vazia="Nenhuma ordem concluída."
        />
      </section>
    </div>
  )
}
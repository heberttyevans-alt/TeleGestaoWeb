import { useState } from 'react';
import { Link } from 'teact-router-dom';
import { criarCliente } from '../services/Api.js';

const camposEndereco = [
    {nome: 'logradouro', rotulo: "Logradouro", maxLength: 195},
    {nome: 'numero', rotulo: 'Número', maxLength: 20},
    {nome: 'comolemento', rotulo: 'Complemento', maxLength: 100},
    {nome: 'bairro', rotulo: 'Bairro', maxLength: 100},
    {nome: 'cidade', rotulo: 'Cidade', maxlength: 2},
    {nome: 'estado', rotulo: 'Estado', maxLength: 9},
]

const classeInput = 
    'w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100'

export default function CriarClientes() {
    const [tipoPessoam, setTipoPessoa] = useState('PF')
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')
    const [sucesso, setSUcesso] = useState('')

    async function handleSubmit(event) {
        event.preventDefault()
        setErro('')
        setSUcesso('')

        const form = event.currentTarget
        const formData = new FormData(form)
        const documento = String(formData.get('documento') || '').trim()
        const numerosDocumento = documento.replace(/\D/g, '')

        if (numerosDocumento) {
            const quantidadeEsperada = tipoPessoa === 'PF' ? 11 : 14

            if (numerosDocumento.length !== quantidadeEsperada) {
                setErro(
                    tipoPessoa === 'PF'
                    ? 'O CPF deve conter 11 números.'
                    : 'O CNPJ deve conter 14 números'
                )
                return
            }
        }
        
        const cep = String(formData.get('cep') || '').trim()
        const numerosCep = cep.replace(/\D/g, '')
        
        if (numeroCep && numerosCep.length !== 8){
            setErro('O CEP deve conter 8 números.')
        }

        const dados = Object.fromEntries(formData.entries())

        setCarregando(true)

        try {
            await criarCliente(dados)
            form.reset()
            setTipoPessoa('PF')
            setSUcesso('Cliente cadastrado com sucesso')
        }catch (error){
            setErro(error.message || 'Não foi possível cadastar o cliente.')
        }finally {
            setCarregando(false)
        }
    }

    return(
        <div className='mx-auto max-w-4xl space-y-6'>
            <header>
                <Link
                    to="/"
                    className="text-sm font-medium text-sky-700 hover:underline">
                        ← Voltar para o painel
                </Link>

                <h1 className="mt-3 text-2xl font-bold text-slate-900">
                    Cadastro de Clientes
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Preencha os dados para adicionar um novo cliente ao Sistema.
                </p>
            </header>

            <form 
                onSubmit={handleSubmit}
                className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <section className="space-y-4">
                    <h2 className="font-semibold text-slate-900">
                        Dados do cliente
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="space-y-1.5 sm:cols-span-2">
                            <span className="text-sm font-medium text-slate-700">
                                Nome completo / Razão social *
                            </span>
                            <input
                                name="nome"
                                required
                                maxLength={195}
                                autoComplete='name'
                                className={classeInput}
                            />
                        </label>

                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-slate-700">
                                Tipo de pessoa *
                            </span>
                            <select
                                name="tipoPessoa"
                                value={tipoPessoa}
                                onChange={(event) => setTipoPessoa(event.target.value)}
                                className={`${classeInput} bg-white`}
                            >
                                <option value="PF">Pessoa física</option>
                                <option value="PJ">Pessoa jurídica</option>
                            </select>
                        </label>

                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-slate-700">
                                {tipoPessoa === 'PF' ? 'CPF' : 'CNPJ'}
                            </span>
                            <input
                                name="documento"
                                inputMode="numeric"
                                maxLength={tipoPessoa === 'PF' ? 14 : 18}
                                placeHolder={
                                    tipoPessoa === 'PF'
                                        ? '000.000.000-00'
                                        : '00.000.000/0000-00'
                                }
                                className={classeInput}
                            />
                        </label>

                        <label className="space-y-1.5">
                            <span className="text-sm font-medium text-slate-700">
                                E-mail
                            </span>
                            <input
                                name="email"
                                type="email"
                                maxLength={190}
                                autoComplete="email"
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
                                className={classeIput}
                            />
                        </label>
                    </div>
                </section>

                <section className="space-y-4 border-t boreder-slate-100 pt-5">
                    <h2 className="font-semibold text-slate-900">Endereço</h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {camposEndereco.map((campo) => (
                            <label key={campo.nome} className="space-y-1.5">
                                <span className="text-sm font-medium text-slate-700">
                                    {campo.rotulo}
                                </span>
                                <input
                                    name={campo.nome}
                                    maxLength={campo.maxLength}
                                    autoComplete={
                                        campo.nome === 'cep' ? 'postal-code' : undefined
                                    }
                                    className={classInput}
                                />
                            </label>
                        ))}
                    </div>
                </section>

                {erro && (
                    <p
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                        {erro}
                    </p>
                )}

                {sucesso && (
                    <p
                        role="status"
                        className="rouded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                            {sucesso}
                    </p>
                )}

                <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                    <Link
                        to="/"
                        className="rounded-lg border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50">
                            Cancelar
                    </Link>

                    <button
                        type="submit"
                        disable={carregando}
                        className="rounded-lg bg-[#1B313F] px-5 py-2.5 text-sm font-semi-bold text-white hover:bg=[#12222D] disabled:cursor-not-allowed disabled:opacity-60">
                            {carregando ? 'Salvando...' : 'Cadastrar cliente'}
                    </button>
                </div>
            </form>
        </div>
    )
}
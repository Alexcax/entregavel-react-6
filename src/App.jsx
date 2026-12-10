import { useEffect, useRef, useState } from 'react'
import PokemonCard from './components/PokemonCard'

const api = 'https://pokeapi.co/api/v2/pokemon'
const vazio = { tipo: 'inicial' }

export default function App() {
  const [campo, setCampo] = useState('')
  const [resultado, setResultado] = useState({ tipo: 'carregando' })
  const requisicao = useRef(null)

  async function buscar(termo, controller) {
    try {
      const resposta = await fetch(`${api}/${encodeURIComponent(termo)}/`, { signal: controller.signal })
      if (controller.signal.aborted) return
      if (resposta.status === 404) {
        setResultado({ tipo: 'nao-encontrado', termo })
        return
      }
      if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
      const pokemon = await resposta.json()
      if (!controller.signal.aborted) setResultado({ tipo: 'sucesso', pokemon })
    } catch {
      if (!controller.signal.aborted) setResultado({ tipo: 'erro' })
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    requisicao.current = controller
    buscar('pikachu', controller)
    return () => requisicao.current?.abort()
  }, [])

  function enviar(event) {
    event.preventDefault()
    const termo = campo.trim().toLowerCase()
    if (!termo) return
    requisicao.current?.abort()
    const controller = new AbortController()
    requisicao.current = controller
    setResultado({ tipo: 'carregando' })
    buscar(termo, controller)
  }

  function limpar() {
    requisicao.current?.abort()
    setCampo('')
    setResultado(vazio)
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 px-5 py-12">
      <h1 className="text-4xl font-bold">Busca de Pokémon</h1>
      <form onSubmit={enviar} className="space-y-2">
        <label htmlFor="pokemon" className="block font-semibold">Nome ou número na Pokédex</label>
        <div className="flex flex-wrap gap-2">
          <input id="pokemon" required value={campo} onChange={(event) => setCampo(event.target.value)} placeholder="Ex.: pikachu ou 25" className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2" />
          <button disabled={!campo.trim()} className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:bg-slate-500">Buscar</button>
        </div>
      </form>
      <div aria-live="polite">
        {resultado.tipo === 'inicial' && <p className="text-slate-600">Digite um nome ou número para começar.</p>}
        {resultado.tipo === 'carregando' && <p className="rounded-lg bg-indigo-100 p-4 text-indigo-900">Carregando Pokémon…</p>}
        {resultado.tipo === 'erro' && <p className="rounded-lg bg-rose-100 p-4 text-rose-900">A consulta falhou. Tente buscar novamente.</p>}
        {resultado.tipo === 'sucesso' && <PokemonCard pokemon={resultado.pokemon} />}
        {resultado.tipo === 'nao-encontrado' && (
          <section className="space-y-3 rounded-xl bg-amber-100 p-5 text-amber-950">
            <h2 className="font-bold">Pokémon não encontrado</h2>
            <p className="break-words">Não encontramos “{resultado.termo}”. Confira o nome ou número e tente novamente.</p>
            <button onClick={limpar} className="rounded-lg bg-amber-900 px-4 py-2 font-semibold text-white">Limpar</button>
          </section>
        )}
      </div>
    </main>
  )
}

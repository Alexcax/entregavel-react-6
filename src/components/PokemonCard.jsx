export default function PokemonCard({ pokemon }) {
  const imagem = pokemon.sprites.front_default

  return (
    <article className="flex flex-wrap items-center gap-5 rounded-xl border border-indigo-100 bg-white p-5 shadow-sm">
      {imagem && <img src={imagem} alt={pokemon.name} width="96" height="96" className="rounded-lg bg-indigo-50" />}
      <div>
        <p className="text-sm text-slate-600">Pokédex #{pokemon.id}</p>
        <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
        <p className="mt-2">Tipos: {pokemon.types.map(({ type }) => type.name).join(', ')}</p>
        <p>Altura: {pokemon.height / 10} m · Peso: {pokemon.weight / 10} kg</p>
      </div>
    </article>
  )
}

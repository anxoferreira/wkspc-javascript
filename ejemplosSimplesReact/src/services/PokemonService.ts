export async function PokemonService(signal:AbortSignal): Promise<Pokemon[]> {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10', { signal })
    if(!response.ok) throw new Error("Error al llamar a la api: " + response.status)
    const pokemons = await response.json()
    return pokemons.results
}

export interface Pokemon {
    name: string
}
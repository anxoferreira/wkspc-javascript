import { useEffect, useState } from "react"
import { PokemonService, type Pokemon } from "../services/PokemonService"

export default function Ejem12() {
    
    const [pokemons, setPokemons] = useState<Pokemon[]>([])
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(  () => { // Se ejecuta cuando se monta el componente
            const controller = new AbortController()
            async function load() {
                try{
                    const datos = await PokemonService(controller.signal)
                    setPokemons(datos)
                    setLoading(false)
                }catch(error){
                    if (error instanceof DOMException && error.name === "AbortError") return
                    setError("error chungo" +error)
                }finally {
                    setLoading(false)
                }
            
        }
        load()

        return()=>{ //esto se entera cuando se desmonta
            controller.abort()
        }

    }, [])

    if(loading) return <div>Cargando pokemon</div>
    if(error) return <div className="text-red-700">{error}</div>
    if(pokemons.length === 0) return <div>No hay pokemones</div>

    return (
        <>
            <ul>
                {pokemons.map( pokemon => <li key={pokemon.name}>{pokemon.name}</li>)}
            </ul>
        </>
        
    )
    
}
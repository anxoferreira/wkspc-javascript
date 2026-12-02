import { useState } from "react"

function MiBoton() {
    // let contador = 0 -> Esto está mal hecho
    const [contador, setContador] = useState(0)

    function handleClick() {
        // contador++ -> Mal también se usa setContador
        setContador(prev => prev + 1)
        console.log("El contador vale: ", contador)
    }

    return <button onClick={handleClick} className="border p-2 bg-amber-400 rounded-2xl hover:bg-sky-500 text-black">Púlsame {contador}</button>
}

export default function Ejem08() {
    return <MiBoton/>
}
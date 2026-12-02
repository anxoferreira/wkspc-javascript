import { useEffect, useState } from "react"

function MiComponente() {

    const [contador, setContador] = useState(1)
    useEffect(  () =>{
        console.log("El valor del contador ha cambiado a: ", contador)
    } ,   [contador] )

    useEffect(  () => {
        console.log("Esto se muestra una sola vez, cuando se monta el componente")

        return () => {
            console.log("Esto ocurre una vez cuando se desmonta el componente")
        }
    }  ,  [])

    useEffect(  () => {
        console.log("Esto se muestra una sola vez, cuando la página se renderice")

    }  , )

    function handleClick() {
        setContador(contador + 1)
    }

    return <div>
        <button onClick={handleClick} className="border p-2 bg-emerald-500 rounded-2xl hover:bg-slate-500 text-black">{contador}</button>
    </div>
}

export default function Ejem11() {
    return <MiComponente/>
}
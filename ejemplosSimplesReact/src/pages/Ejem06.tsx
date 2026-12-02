import type { CSSProperties } from "react"

const misEstilos: CSSProperties = {
    backgroundColor: "green",
    padding: "8px 16px",
    color: "black"
}

export default function Ejem06() {
    return (
        <>
            <button className="naranja">Botón usando clases CSS</button>
            <button className="bg-blue-500 p-4 py-2 text-black">Botón usando clases TailWind</button>
            <button style={misEstilos}>Botón usando objetos de estilos</button>
            <button style={ {backgroundColor: "red", color: "black", padding: "8px 16px"} }>Botón usando objetos directos</button>
        </>
    )
}
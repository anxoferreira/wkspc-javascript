interface Props {
    color: string,
    size: number,
    activo: boolean,
    dimensiones: number[],
    colorSecundario?: string ,
    forma?: "cuadrada" | "rectangular" | "triangular"
}

function MiComponente({color, size, activo, dimensiones, colorSecundario, forma}: Props) {
    return (
        <div>
            Soy un componente de color {color}, 
             de tamaño {size}, 
             {activo? "está activo": "no está activo"},
             dimensiones: {dimensiones[0]} {dimensiones[1]}
             {colorSecundario && <p>, de color secundario {colorSecundario} </p>},
             de forma {forma}
        </div>
    )
}

export default function Ejem05() {
    return <MiComponente 
                color="Rojo" 
                size={13} 
                activo={false} 
                dimensiones={[34, 67]}
                forma="cuadrada"/>
}
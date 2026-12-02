interface Props{
    nombre:string
}

function Saluda1({nombre}: Props) {
    return <div className="p-4 font-extrabold text-4xl text-lime-500">¡¡¡Hola {nombre}!!!</div>
}

const Saluda2 = ({nombre}: Props) => <div className="p-4 font-extrabold text-4xl text-teal-500">¡¡¡SALUDOS {nombre}!!!</div>

export default function Ejem02() {
    return <> 
        <Saluda1 nombre="Ana"/> 
        <Saluda2 nombre="Rosa"/>
    </>
}
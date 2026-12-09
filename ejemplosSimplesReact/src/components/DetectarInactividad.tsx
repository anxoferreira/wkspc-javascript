import { useEffect, useState } from "react"

export function DetectarInactividad(){

    const [activo, setActivo] = useState(true);

    useEffect( () => {
        console.log("Componente montado")

        let temporizador: ReturnType<typeof setTimeout>

        const reiniciarTemporizador = () => {
            setActivo(true)
            clearTimeout(temporizador)
            temporizador = setTimeout( () => {
                setActivo(false)
            }, 5000)
        }

        //iniciar temporizador
        reiniciarTemporizador()

        //ver actvividad
        window.addEventListener('mousemove', reiniciarTemporizador)

        //limpiar
        return () => {
            window.removeEventListener('mousemove', reiniciarTemporizador)
            clearTimeout(temporizador)
            console.log("Componente desmontado")
        }
    }, [])

    useEffect( () => {
        console.log("Página renderizada")
    }, )

    return(
        <>
        <div>
            <p className={`font-bold ${activo ? 'text-green-600' : 'text-red-600'}`}>
                {activo ? 'Usuario activo' : 'Usuario inactivo'}
            </p>
        </div>
        </>
    )
}

export default DetectarInactividad
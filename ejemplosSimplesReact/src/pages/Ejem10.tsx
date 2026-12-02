const nombres = ["Antonio", "Pepe", "Marta", "Daniel", "Angel"]
    const asignaturas = [
        {id: 2, nombre:"Gestion empresarial", dificultad:"8"},
        {id: 3, nombre:"Interfaces", dificultad:"10"},
        {id: 4, nombre:"PSP", dificultad:"3"},
        {id: 5, nombre:"Acceso datos", dificultad:"10"},
        {id: 6, nombre:"Multimedia", dificultad:"7"},
        {id: 7, nombre:"Ingles", dificultad:"2"},
        {id: 8, nombre:"IPE II", dificultad:"2"},
        {id: 9, nombre:"Digitalizacion", dificultad:"1"}
    ]

    function Profesores(){
        return(
            <>
            <h2>Lista de profesores</h2>
            <ul>
                {nombres.map(nombre => <li key={nombre}>{nombre}</li>)}
            </ul>


            <h2>Lista de asignaturas</h2>
            <ul>
                {asignaturas.map(asignaturas => <li style={{color: Number(asignaturas.dificultad) < 5 ? "yellow" : "green"}} key={asignaturas.id}>{asignaturas.nombre} - Dificultad: {asignaturas.dificultad}</li>)}
            </ul>
            </>
        )
    }

    export default function Ejem10() {
        return <Profesores/>
    }
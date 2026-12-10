import { useParams } from "react-router"

export default function Ejem15() {
    const { id } = useParams()

    if (!id) {
        return <div>No se ha pasado ningun parametro</div>
    }

    return <div>Se me ha pasado el parametro {id}</div>
}
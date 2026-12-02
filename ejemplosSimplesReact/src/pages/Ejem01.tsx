import { Component } from "react";

interface Props {
    nombre: string
}

class Saluda extends Component<Props> {

    render() {
        return <div className="p-4 font-extrabold text-4xl text-emerald-500">¡¡¡Hola {this.props.nombre}!!!</div>
    }

}

export default function Ejem01() {
    return <Saluda nombre="Manuel"/>
}
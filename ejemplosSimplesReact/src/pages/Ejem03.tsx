const Admin = () => <p>Soy el panel del Admin</p>
const Invitado = () => <p>Soy el panel del Invitado</p>

export default function Ejem03() {
    const isAdmin = true
    return isAdmin === true ? <Admin/> : <Invitado/>
}

/*
export default function Ejem03() {

    const isAdmin = true
    if(isAdmin) {
        return <Admin/>
    } else {
        return <Invitado/>
    }

}
    Esto no está bien por culpa de que estamos usando if es mejor usando la ternaria
*/
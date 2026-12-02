function Error() {
    return <div>Hay un error</div>
}

export default function Ejem04() {
    const hayErrores = false
    return <>
        {hayErrores && <Error/>}
    </>   
}
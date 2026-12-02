import type { ReactNode } from "react"

interface Props {
    children: ReactNode
}

function Mensaje({ children }: Props){
    return <p>{children}</p>
}

export default function Ejem09() {
    return <Mensaje>
        hola <strong>Bro</strong>
    </Mensaje>
}
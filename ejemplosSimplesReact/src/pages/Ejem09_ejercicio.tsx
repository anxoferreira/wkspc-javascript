import type { ReactNode } from "react";

interface Props {
    celsius: number;
}

interface MensajeProps {
    children: ReactNode;
}

function Mensaje({ children }: MensajeProps) {
    return <p>{children}</p>;
}

function ConversorGrados({ celsius }: Props) {
    const fahrenheit = (celsius * 9) / 5 + 32;
    const color = celsius <= -273 ? "red" : "green";

    return (
        <div style={{ color }}>
            <Mensaje>
                {celsius} °C equivalen a {fahrenheit.toFixed(1)} °F
            </Mensaje>
        </div>
    );
}

export default function Ejem09_ejercicio() {
    return <ConversorGrados celsius={30} />;
}
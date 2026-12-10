import { useCounter } from "../hooks/useCounter"

export default function Ejem14(){
    
    const{cont, incrementar, decrementar} =useCounter()

    return <div>
        <button className="border rounded-2xl bg-blue-50" onClick={incrementar}>{cont}</button>
        <button className="border rounded-2xl bg-blue-50" onClick={decrementar}>{cont}</button>
    </div>
}
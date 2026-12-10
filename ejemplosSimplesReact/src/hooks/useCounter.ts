import { useState } from "react"

export function useCounter(initialValue=0){

    const[cont, setCont] = useState<number>(initialValue)

        
    function incrementar(){
        setCont(prev => prev + 1)
    }

    function decrementar(){
        setCont(prev => prev - 1)
    }

    function reset(){
        setCont(initialValue)
    }

    return {cont, incrementar, decrementar, reset}

}
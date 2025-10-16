class ServiceCalculadora{
    somaNumeros(num1,num2){
        if(isNaN(num1)||isNaN(num2)){
            throw new Error("Apenas numeros sao permitidos")
        }
        const numero1 = num1
        const numero2= num2
        const result = numero1+numero2
        return(result)
    }
    subtraiNumeros(num1,num2){
        if(isNaN(num1)||isNaN(num2)){
            throw new Error("Apenas numeros sao permitidos")
        }
        const numero1 = num1
        const numero2= num2
        const result = numero1-numero2
        return(result)
    }
    multiplicaNumeros(num1,num2){
        if(isNaN(num1)||isNaN(num2)){
            throw new Error("Apenas numeros sao permitidos")
        }
        const numero1 = num1
        const numero2= num2
        const result = numero1*numero2
        return(result)
    }
    divideNumeros(num1,num2){
        if(isNaN(num1)||isNaN(num2)){
            throw new Error("Apenas numeros sao permitidos")
        }
        const numero1 = num1
        const numero2= num2
        const result = numero1/numero2
        return(result)
    }
    raizNumeros(num1){
        if(isNaN(num1)){
            throw new Error("Apenas numeros sao permitidos")
        }
        const numero1 = num1
        const numero2= 0.5
        const result = numero1**numero2
        return(result)
    }
    potenciaNumeros(num1,num2){
        if(isNaN(num1)||isNaN(num2)){
            throw new Error("Apenas numeros sao permitidos")
        }
        const numero1 = num1
        const numero2= num2
        const result = numero1**numero2
        return(result)
    }
}
export default new ServiceCalculadora()
import ServiceCalculadora from "../service/calculadora.js"
class ControllerCalculadora {
    somaNumeros(req, res) {
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2

            const somaFinal =ServiceCalculadora.somaNumeros(num1,num2)

           
        res.send({ somaFinal })
        }catch(error) {
            res.status(400).send({msg:error.message})
        }
    }
    subtraiNumeros(req,res){
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2

            const subtraiFinal =ServiceCalculadora.subtraiNumeros(num1,num2)
            res.send({subtraiFinal})
        } catch (error) {
            res.status(400).send({msg:error.message})
        }
    }


    multiplicaNumeros(req,res){
         try {
            const num1 = req.body.num1
            const num2 = req.body.num2

            const multiplicaFinal =ServiceCalculadora.multiplicaNumeros(num1,num2)
            res.send({multiplicaFinal})
        } catch (error) {
            res.status(400).send({msg:error.message})
        }
    }
    divideNumeros(req,res){
         try {
            const num1 = req.body.num1
            const num2 = req.body.num2

            const divideFinal =ServiceCalculadora.divideNumeros(num1,num2)
            res.send({divideFinal})
        } catch (error) {
            res.status(400).send({msg:error.message})
        }
    }
    raizNumeros(req,res){
         try {
            const num1 = req.body.num1

            const raizFinal =ServiceCalculadora.raizNumeros(num1)
            res.send({raizFinal})
        } catch (error) {
            res.status(400).send({msg:error.message})
        }
    }
    potenciaNumeros(req,res){
         try {
            const num1 = req.body.num1
            const num2 = req.body.num2

            const potenciaiFinal =ServiceCalculadora.potenciaNumeros(num1,num2)
            res.send({potenciaiFinal})
        } catch (error) {
            res.status(400).send({msg:error.message})
        }
    }

}
export default new ControllerCalculadora()
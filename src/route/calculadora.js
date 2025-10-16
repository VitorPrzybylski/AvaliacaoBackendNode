import express from 'express'
import ControllerCalculadora from '../controller/calculadora.js'
const router = express.Router()


router.get('/api/pessoa/:id', (req, res) => {
    const nome = req.query.nome
    console.log(req.params)
    res.status(200).send("Hello " + nome)
})

router.post('/somaNumeros',ControllerCalculadora.somaNumeros )
router.post('/subtraiNumeros',ControllerCalculadora.subtraiNumeros)
router.post('/multiplicaNumeros',ControllerCalculadora.multiplicaNumeros)
router.post('/divideNumeros',ControllerCalculadora.divideNumeros)
router.post('/raizNumeros',ControllerCalculadora.raizNumeros)
router.post('/potenciaNumeros',ControllerCalculadora.potenciaNumeros)

export default router
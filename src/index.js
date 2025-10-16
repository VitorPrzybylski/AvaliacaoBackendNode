import express, { json } from 'express'
import router from './route/calculadora.js'

const app =express()

app.use(express.json())
app.use('/api',router)

const port =3000
app.listen(port, ()=>{
    console.log(`Servidor Rodando na porta ${port}`)
})
import express from "express"
import { authRouter } from "./auth/routes/auth.routes.js"

export const app = express()

app.use(express.json({limit: '16kb'}))

app.use('/api/auth', authRouter)
// endpoint http://localhost:3000/prueba
app.get('/prueba', (req, res) => {
    res.status(200).send('El servidor funciona!!!')
})

app.get('/api/health', (_req, res) => {
    res.status(200).json( { status: 'OK'} )
})
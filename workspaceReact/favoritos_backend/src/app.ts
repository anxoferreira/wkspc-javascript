import express from "express"

export const app = express()

// endpoint http://localhost:3000/prueba
app.get('/prueba', (req, res) => {
    res.status(200).send('El servidor funciona!!!')
})

app.get('/api/health', (_req, res) => {
    res.status(200).json( { status: 'OK'} )
})
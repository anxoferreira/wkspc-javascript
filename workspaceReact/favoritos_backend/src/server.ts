import { app } from './app.js'
import { pool } from './db/postgres.js'

const port = 3000

// API RESTfull

try{
    await pool.query('SELECT 1')
    console.log('conectado correctamente')
}catch(error){
    const msg = error instanceof Error ? error.message: 'Error desconocido'
    console.error('error al conectar con postgres ', msg)
    await pool.end()
    process.exit(1)
}


app.listen(port, () =>{
    console.log("El servidor se encendió en el puerto 3000")
})
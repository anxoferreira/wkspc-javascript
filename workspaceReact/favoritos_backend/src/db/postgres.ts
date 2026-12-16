import pg from 'pg'

// postgresql://usuario:contraseña@servidor:puerto/nombre_bd
// postgresql://postgres:Ad1234@localhost:5433/favoritos
export const pool = new pg.Pool({
  connectionString: 'postgresql://postgres:Ad1234@localhost:5433/favoritos',
  connectionTimeoutMillis: 5000,
})

pool.on('error', (error) => console.error('error al conectar ', error.message))
import { pool } from "../../db/postgres.js"

export async function insertUser(email: string, password_hash: string) {
    const query=`INSERT INTO users(email, password_hash)
                VALUES ($1, $2)
                RETURNING id, email

    `
    const result = await pool.query(query, [email, password_hash])
    return result.rows[0] ?? null
}
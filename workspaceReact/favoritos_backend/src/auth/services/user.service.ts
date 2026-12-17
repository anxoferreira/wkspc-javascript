import argon2 from "argon2"
import { insertUser } from "../repositories/user.repository.js"
import { RegisterInput } from "../schemas/auth.schema.js"

// EL servicio trabaja con APIs, disco y repositorios
export async function registerUser(user: RegisterInput) {
    const {email, password} = user
    // Encriptamos el password
    const password_hash = await argon2.hash(password,
        {
            type: argon2.argon2id,
            timeCost: 3,
            parallelism: 4
        }
    )
    return insertUser(email, password_hash)
}
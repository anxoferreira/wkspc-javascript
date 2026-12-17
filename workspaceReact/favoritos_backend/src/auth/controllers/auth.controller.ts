import { registerUser } from "../services/user.service.js";
import { Request, Response } from "express";
// El 

export async function register(req: Request, res: Response) {
    
    const input = req.body
    const user = await registerUser(input)
    res.status(201).json(user)
}
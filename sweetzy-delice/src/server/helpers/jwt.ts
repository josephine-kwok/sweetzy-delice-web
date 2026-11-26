import { ObjectId } from "mongodb"
import jwt from 'jsonwebtoken'

const secret_key = process.env.JWT_SECRET_KEY || "sweetzydelice"

export interface IJwtPayload {
    _id: ObjectId
    email: string
}

export function signToken(payload: IJwtPayload) : string{
    return jwt.sign(payload, secret_key)
}

export function verifyToken(token: string) {
    return jwt.verify(token, secret_key)
}
import bcrypt from "bcryptjs"

export function hashPassword(password: string) : string {
    return bcrypt.hashSync(password, 10)
}

export function comparePass(password: string, hashedPass:string): boolean {
    return bcrypt.compareSync(password, hashedPass)
}
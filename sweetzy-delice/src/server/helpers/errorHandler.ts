import { ZodError } from "zod"
import { CustomError } from "./CustomError"
import { JsonWebTokenError } from "jsonwebtoken"

export default function errorHandler(error: unknown) {
    let message: string = "Internal Server Error"
    let status: number = 500

    if (error instanceof CustomError) {
        message = error.message
        status = error.status

    } else if (error instanceof ZodError) {
        const issues = error.issues
        const messages = issues.map(issue => `${issue.path}: ${issue.message}`).join(";")

        message = messages
        status = 400
        
    } else if (error instanceof JsonWebTokenError){
        message = error.message
        status = 401
    }

    return {message, status}
}
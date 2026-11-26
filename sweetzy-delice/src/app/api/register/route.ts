import errorHandler from "@/server/helpers/errorHandler"
import User from "@/server/models/User"
import { ZodError } from "zod"


export async function POST(req: Request) {
    try {
        const { name, username, email, password } = await req.json()
        const message = await User.register({ name, username, email, password })

        return Response.json({ message: message }, { status: 200 })
    } catch (error: unknown) {
        const {message, status} = errorHandler(error)
        return Response.json({message}, {status})

    }
}
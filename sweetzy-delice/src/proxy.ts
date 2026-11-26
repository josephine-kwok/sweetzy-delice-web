import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { UnauthorizedError } from "./server/helpers/CustomError";
import { IJwtPayload, verifyToken } from "./server/helpers/jwt";
import User from "./server/models/User";
import errorHandler from "./server/helpers/errorHandler";

export async function proxy(request: NextRequest) {
    try {
        const pathname = request.nextUrl.pathname
        if (!pathname.startsWith("/api")) return NextResponse.next()

        const protectedPathNames = ["/api/wishlist"]
        if (!protectedPathNames.includes(pathname)) return NextResponse.next()

        const cookieStore = await cookies()
        const token = cookieStore.get("access_token")

        if (!token) throw new UnauthorizedError("Unauthorized")
        
        const payload = verifyToken(token.value) as IJwtPayload
        
        const user = await User.getUserById(payload._id.toString())
        if(!user) throw new UnauthorizedError("Unauthorized")
        
        const requestHeaders = new Headers(request.headers)
        requestHeaders.set("x-user-id", user._id.toString())
        requestHeaders.set("x-user-email", user.email)

        const response = NextResponse.next({
            request: {
                headers: requestHeaders
            }
        })

        return response
        
        
    } catch (error: unknown) {
       const {message, status} = errorHandler(error)
        return Response.json({message}, {status})
    }   

}
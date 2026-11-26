import User from "@/server/models/User";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest){
    const userId = request.headers.get("x-user-id")
    const email = request.headers.get("x-user-email")

    const user = await User.getUserById(userId as string)
    


    return Response.json(user, {status: 200})
}
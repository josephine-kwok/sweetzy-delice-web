import User from "@/server/models/User";


export async function GET(){
    const users = await User.getUsers()
    return Response.json({users}, {status: 200})
}
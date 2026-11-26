import User from "@/server/models/User"


interface ICtx {
    params: Promise<{userId: string}>
}

export async function GET(request: Request, ctx: ICtx){
    const {userId} = await ctx.params
    const user = await User.getUserById(userId)
    
    return Response.json(user, {status:200})
}
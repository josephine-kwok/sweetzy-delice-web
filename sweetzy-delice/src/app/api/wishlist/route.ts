
import errorHandler from "@/server/helpers/errorHandler";
import Wishlist from "@/server/models/Wishlist";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const userId = request.headers.get("x-user-id")
        // const email = request.headers.get("x-user-email")

        if (!userId) return Response.json({ message: "Unauthorized" }, { status: 401 })
        // console.log(userId);

        const body = await request.json()
        const { productId } = body
        if (!productId) {
            return Response.json({ message: "Product ID is required" }, { status: 400 })
        }

        const newWishlist = await Wishlist.addToWishLists(userId, productId)

        return Response.json(newWishlist, { status: 200 })
    } catch (error: unknown) {
        const { message, status } = errorHandler(error)
        return Response.json({ message }, { status })
    }
}

export async function GET(request: NextRequest){
    try {
        const userId = request.headers.get("x-user-id")
        // console.log(userId, "<<");
        
        if (!userId) return Response.json({ message: "Unauthorized" }, { status: 401 })

        const wishlist = await Wishlist.getWishlists(userId)
        // console.log(wishlist, "<<");
        
        return Response.json(wishlist, {status: 200})
        
    } catch (error: unknown) {
        const { message, status } = errorHandler(error)
        return Response.json({ message }, { status })
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const userId = request.headers.get("x-user-id")
        // const email = request.headers.get("x-user-email")

        if (!userId) return Response.json({ message: "Unauthorized" }, { status: 401 })
        // console.log(userId);

        const body = await request.json()
        const { productId } = body
        if (!productId) {
            return Response.json({ message: "Product ID is required" }, { status: 400 })
        }

        const deletedWishlist = await Wishlist.deleteWishList(userId, productId)

        return Response.json(deletedWishlist, { status: 200 })
    } catch (error: unknown) {
        const { message, status } = errorHandler(error)
        return Response.json({ message }, { status })
    }
}
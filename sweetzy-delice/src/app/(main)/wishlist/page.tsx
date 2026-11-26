import { baseUrl } from "@/constant/baseUrl"
import { IUser } from "@/types/user.type"
import { cookies } from "next/headers"

export default async function WishlistPage(){
    const cookieStore = await cookies()
    const token = cookieStore.get("access_token")

    const resp = await fetch(`${baseUrl}/api/wishlist`, {
        headers: {
            "Cookie": `access_token=${token?.value}`
        }
    })

    const data: IUser = await resp.json()

    return (
        <div>Wishlist</div>
    )
}
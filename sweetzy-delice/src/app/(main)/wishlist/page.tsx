
import WishlistList from "@/components/WishlistList"

import { cookies } from "next/headers"

export default async function WishlistPage(){
    const cookieStore = await cookies()
    const token = cookieStore.get("access_token")

    if(!token){
        return (
            <div>
                <h1>Please Login First</h1>
                <WishlistList />
            </div>
        )
    }

    return (
        <div>
            <WishlistList />
        </div>
    )
}
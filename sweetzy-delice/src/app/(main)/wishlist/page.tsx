
import WishlistList from "@/components/WishlistList"
import { cookies } from "next/headers"

export default async function WishlistPage() {
    const cookieStore = await cookies()
    const token = cookieStore.get("access_token")

    return (
        <div className="min-h-screen flex flex-col">
            <main className="flex-1">
                {token ? (
                    <div className="flex flex-col items-center px-40 py-20">
                        <WishlistList />
                    </div>
                ) : (
                    <h1>Please Login First</h1>
                )}
            </main>
        </div>
    )
}
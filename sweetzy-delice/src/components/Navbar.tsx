import Image from "next/image"
import { Heart, House, CakeSlice } from "lucide-react";
import Link from "next/link";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { redirect } from "next/navigation";

async function handleLogout(){
    "use server"

    const cookieStore = await cookies()
    cookieStore.delete("access_token")
    redirect("/")
}

async function NavbarContent() {
    const cookieStore = await cookies()
    const token = cookieStore.get("access_token")

    return (
        <nav className="bg-[#FFF7ED] sticky top-0 h-24 z-20 shadow-lg">
            <div className="flex justify-between items-center h-full px-10">
                <Image src="/sweetzy-delice.png" className="p-5" alt="sweetzy-delice logo" width={150} height={10} />

                <div className="flex justify-center items-center gap-10">
                    <div className="flex flex-col justify-center items-center gap-1">
                        <Link href={"/"}><House color="#F97316" /></Link>
                        <span className="text-xs text-[#78350F] font-bold">Home</span>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-1">
                        <Link href={"/products"}><CakeSlice color="#F97316" /></Link>
                        <span className="text-xs text-[#78350F] font-bold">Products</span>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-1">
                        <Link href={"/wishlist"} ><Heart color="#F97316" /></Link>
                        <span className="text-xs text-[#78350F] font-bold">Wishlists</span>
                    </div>
                </div>

                {token ? (
                    <form action={handleLogout}>
                        <button
                            type="submit"
                            className="bg-[#FAA2A2] hover:bg-[#FF8A8A] rounded-3xl w-20 flex justify-center items-center h-10 shadow-lg font-bold"
                        >
                            Logout
                        </button>
                    </form>
                ) : (
                    <div className="bg-[#FAA2A2] hover:bg-[#FF8A8A] rounded-3xl w-20 flex justify-center items-center h-10 shadow-lg font-bold">
                        <Link href={"/login"}>Login</Link>
                    </div>
                )}
            </div>
        </nav>
    )
}

export default async function Navbar() {

    return (
        <Suspense>
            <NavbarContent />
        </Suspense>    
    )
}
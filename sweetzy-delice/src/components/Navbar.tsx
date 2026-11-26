import Image from "next/image"
import { Heart, Search, CakeSlice } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-[#FFF7ED] sticky top-0 h-24 z-20">
            <div className="flex justify-between items-center h-full px-10">
                <Image src="/sweetzy-delice.png" className="p-5" alt="sweetzy-delice logo" width={150} height={10} />

                <div className="flex justify-center items-center gap-10">
                    <div className="flex flex-col justify-center items-center">
                        <Link href={"/products"}><CakeSlice color="red" /></Link>
                        <span>Products</span>
                    </div>

                    <form className="w-[450px]">
                        <div className="relative">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                    <Search size={16} className="text-gray-500" />
                                </div>
                            </div>
                            <input
                                type="search"
                                id="search"
                                className="block w-full p-3 ps-9 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
                                placeholder="Search"

                            />
                            <button
                                type="button"
                                className="absolute end-1.5 bottom-1.5 text-black bg-pink-200 hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none"
                            >
                                Search
                            </button>
                        </div>
                    </form>

                    <div className="flex flex-col justify-center items-center">
                        <Link href={"/wishlist"} ><Heart /></Link>
                        <span>Wishlists</span>
                    </div>
                </div>

                <div className="bg-red-200 rounded-3xl w-20 flex justify-center items-center h-10 shadow-lg">
                    <Link href={"/login"} >Login</Link>
                </div>
            </div>
        </nav>

    )
}
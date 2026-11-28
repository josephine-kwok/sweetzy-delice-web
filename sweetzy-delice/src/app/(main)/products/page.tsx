"use client"

import ProductCard from "@/components/ProductCard"
import { IProduct } from "@/types/product.type"
import { useEffect, useState } from "react"
import { Search } from "lucide-react";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";

export default function ProductPage() {
    const [productList, setProductList] = useState<IProduct[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string>("")

    useEffect(() => {
        async function getProducts() {
            try {
                const resp = await fetch("/api/products")
                const data = await resp.json()

                if (!resp.ok) {
                    throw new Error("Failed to fetch product")
                }

                setProductList(data)
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                }
            } finally {
                setLoading(false)
            }
        }
        getProducts()
    }, [])

    return (
        <>
            <div className="flex flex-col items-center px-40 mb-20">
                {error && <p>{error}</p>}
                {loading && <Loading />}

                <form className="w-[450px] mb-10 mt-10">
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <Search size={16} className="text-gray-500" />
                            </div>
                        </div>
                        <input
                            type="search"
                            id="search"
                            className="block w-full p-3 ps-9 bg-[#FFF7ED] text-heading text-sm rounded-4xl focus:ring-brand focus:border-brand shadow-xs placeholder:text-body shadow-xs"
                            placeholder="Search"

                        />
                        <button
                            type="button"
                            className="absolute end-1.5 bottom-1.5 text-black bg-[#FAA2A2] hover:bg-[#FF8A8A]  shadow-xs font-medium leading-5 rounded-3xl text-xs px-3 py-1.5 focus:outline-none"
                        >
                            Search
                        </button>
                    </div>
                </form>

                <div className="grid grid-cols-5 gap-8">
                    {productList.map((product) => {
                        return (
                            <ProductCard key={product._id.toString()} productCard={product} />
                        )
                    })}
                </div>
            </div>
        </>
    )
}
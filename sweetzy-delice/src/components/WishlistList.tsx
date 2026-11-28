"use client"

import { IProduct } from "@/types/product.type"
import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"

export default function WishlistList() {
    const [data, setData] = useState<IProduct[]>([])
    const [loading, setLoading] = useState(true)
    console.log(data);


    useEffect(() => {
        async function fetchWishList() {
            try {
                const resp = await fetch("/api/wishlist", {
                    credentials: "same-origin"

                })

                if (!resp.ok) {
                    return <p>Failed to load wishlist</p>
                }

                const result: IProduct[] = await resp.json()
                setData(result)

            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false)
            }
        }
        fetchWishList()
    }, [])

    if (loading) {
        return <p>Loading wishlist...</p>
    }

    if (data.length === 0) {
        return <p>Your wishlist is empty.</p>
    }

    return (
        <div className="grid grid-cols-3 gap-5">
            {data.map((product) => (
                <ProductCard
                    key={product._id.toString()}
                    productCard={product}
                    remove={() => {
                        setData((prev) => prev.filter((item) => item._id.toString() !== product._id.toString()))
                    }}
                />
            ))}
        </div>
    )
}
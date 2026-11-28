"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react";
import Product from "@/server/models/Product";
import { IProduct } from "@/types/product.type";


interface IProps {
    productId: string
    remove?: () => void
}

export default function WishlistButton({ productId, remove }: IProps) {
    const [isWishList, setIsWishList] = useState(false)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function checkWishlist() {
            try {
                const resp = await fetch("/api/wishlist")

                if (!resp.ok) {
                    throw new Error("Failed to get wishlist")
                }

                const result:IProduct[] = await resp.json()

                const exists = result.some(
                    (product: IProduct) => product._id.toString() === productId
                )

                setIsWishList(exists)

            } catch (error) {
                console.log(error);

            }
        }
        checkWishlist()
    }, [productId])

    async function handleWishlist() {
        try {
            setLoading(true)

            const resp = await fetch(`/api/wishlist`, {
                method: isWishList ? "DELETE" : "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ productId })
            })

            if (!resp.ok) {
                throw new Error("Failed to add wishlist")
            }

            // setIsWishList(!isWishList)
            if (isWishList) {
                setIsWishList(false)
                remove?.()
            } else {
                setIsWishList(true)
            }

        } catch (error) {
            console.log(error);

        } finally {
            setLoading(false)
        }
    }

    return (
        <button
            onClick={handleWishlist}
            disabled={loading}
        >
            <Heart
                fill={isWishList ? "red" : ""}
                color={isWishList ? "red" : "black"}
            />
        </button>
    )
}
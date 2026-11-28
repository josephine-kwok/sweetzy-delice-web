"use client"

import { IProduct } from "@/types/product.type"
import Link from "next/link"
import WishlistButton from "./WishlistBtn"

interface IProductCard {
    productCard: IProduct
    remove?: () => void
}

export default function ProductCard({ productCard, remove }: IProductCard) {
    return (
        <div className="bg-red-200 w-full h-[350px] flex flex-col items-center rounded overflow-hidden border border-[#9A3412]">

            <Link
                href={`/products/${productCard.slug}`}
                className="w-full"
            >
                <img
                    src={productCard.thumbnail}
                    className="h-48 w-full object-cover"
                    alt={productCard.name}
                />

                <div className="p-4">
                    <h2 className="font-bold">{productCard.name}</h2>

                    <p className="text-gray-500 text-sm mt-2">
                        {productCard.excerpt}
                    </p>
                </div>
            </Link>

            <div className="w-full px-4 flex justify-between items-center">
                <p className="font-bold">{productCard.price}</p>

                <WishlistButton
                    productId={productCard._id.toString()}
                    remove={remove}
                />
            </div>

        </div>
    )
}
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
        <div className="bg-[#FFF7ED] w-full h-[350px] flex flex-col rounded overflow-hidden border-[#9A3412] shadow-lg">

            {/* Product image */}
            <Link href={`/products/${productCard.slug}`}>
                <img
                    src={productCard.thumbnail}
                    className="h-48 w-full object-cover"
                    alt={productCard.name}
                />
            </Link>

            {/* Product information */}
            <div className="p-4 flex flex-col flex-1 min-h-0">

                <Link href={`/products/${productCard.slug}`}>
                    <h2 className="font-bold line-clamp-1 text-[#78350F]">
                        {productCard.name}
                    </h2>

                    <p className="product-excerpt text-gray-500 text-sm mt-2 line-clamp-2">
                        {productCard.excerpt}
                    </p>
                </Link>

                {/* Price and wishlist */}
                <div className="mt-auto flex justify-between items-center pt-3">
                    <p className="font-bold text-[#78350F]">IDR {productCard.price}</p>

                    <WishlistButton
                        productId={productCard._id.toString()}
                        remove={remove}
                    />
                </div>

            </div>
        </div>
    )
}
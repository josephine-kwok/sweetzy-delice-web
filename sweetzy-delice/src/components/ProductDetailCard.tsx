"use client"

import { IProduct } from "@/types/product.type"
import { Heart, ShoppingBag, Minus, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import WishlistButton from "./WishlistBtn"

interface IProductDetailCard {
    productDetail: IProduct
    remove?: () => void
}

export default function ProductDetailCard({ productDetail, remove }: IProductDetailCard) {
    const [selectedImage, setSelectedImage] = useState(productDetail.images[0])
    const [quantity, setQuantity] = useState(1)
    const [isWishlist, setIsWishlist] = useState(false)

    useEffect(() => {
        async function checkWishlist() {
            try {
                const resp = await fetch("/api/wishlist")
                const data = await resp.json()

                // some -> untuk cek apakah suatu data ada atau tidak dalam sebuah array dgn kondisi tertentu (return boolean)
                const isExist = data.some((product: IProduct) => product._id.toString() === productDetail._id.toString())

                setIsWishlist(isExist)
            } catch (error) {
                console.log(error)
            }
        }

        checkWishlist()
    }, [productDetail._id])

    return (
        <main className="w-full bg-[#FFF7ED] py-16 px-6 md:px-12 lg:px-20">

            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb */}
                <p className="text-sm text-[#A16245] mb-8">
                    Home / Products / {productDetail.name}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">

                    {/* Product Images */}
                    <section className="flex flex-col gap-5">
                        <div className="bg-[#FCE8D8] rounded-2xl overflow-hidden">
                            <img
                                src={selectedImage}
                                alt={productDetail.name}
                                className="w-full h-[450px] md:h-[550px] object-cover"
                            />
                        </div>

                        {/* Thumbnail */}
                        <div className="grid grid-cols-4 gap-4">
                            {productDetail.images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(image)}
                                    className={`rounded-xl overflow-hidden border-2 ${selectedImage === image ? "border-[#C2410C]" : "border-transparent"}`}
                                >
                                    <img
                                        src={image}
                                        alt={`${productDetail.name} ${index + 1}`}
                                        className="w-full h-24 object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Product Information */}
                    <section className="flex flex-col justify-center gap-6">
                        <div>
                            <p className="text-sm font-medium tracking-widest uppercase text-[#C2410C] mb-3">
                                Freshly Baked For You
                            </p>

                            <h1 className="text-3xl md:text-4xl font-bold text-[#78350F]">
                                {productDetail.name}
                            </h1>
                        </div>

                        <p className="text-2xl font-bold text-[#C2410C]">
                            IDR {productDetail.price}
                        </p>

                        {/* pembatas */}
                        <div className="h-px bg-[#E8CDB8]" />

                        <p className="text-[#92400E] leading-7">
                            {productDetail.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-3">
                            {productDetail.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="bg-[#FCE6D5] text-[#92400E] px-4 py-2 rounded-full text-sm"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="h-px bg-[#E8CDB8]" />

                        {/* Quantity */}
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-[#78350F]">
                                Quantity
                            </p>

                            <div className="flex items-center border border-[#D6A98C] rounded-full overflow-hidden">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-3 hover:bg-[#FCE6D5]"
                                >
                                    <Minus size={16} />
                                </button>

                                <span className="px-4 font-semibold">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-3 hover:bg-[#FCE6D5]"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4 mt-2">
                            <button className="flex-1 flex items-center justify-center gap-2 bg-[#89573A] text-white py-4 rounded-full hover:bg-[#70452F] transition">
                                <ShoppingBag size={20} />
                                Add to Cart
                            </button>

                            <WishlistButton
                                productId={productDetail._id.toString()}
                                remove={remove}
                            />

                        </div>

                        {/* Additional Information */}
                        <div className="bg-[#FCE8D8] rounded-xl p-5 mt-4">
                            <p className="font-semibold text-[#78350F] mb-2">
                                A Little Note From Us ♡
                            </p>
                            <p className="text-sm text-[#92400E] leading-6">
                                Every treat is made with love and carefully
                                prepared to bring a little sweetness to your day.
                            </p>
                        </div>

                    </section>

                </div>
            </div>
        </main>
    )
}
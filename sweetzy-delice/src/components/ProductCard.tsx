

import { IProduct } from "@/types/product.type"

interface IProductCard {
    productCard: IProduct
}

export default function ProductCard({productCard}: IProductCard) {
    return (
        <>
            {/* card 1*/}
            <div className=" bg-red-200 w-full h-[350px] flex flex-col items-center rounded overflow-hidden border border-[#9A3412]">
                <img
                    src={productCard.thumbnail}
                    className="h-48 w-full object-cover"
                />
                <div className="p-4">
                    <h2 className="font-bold">{productCard.name}</h2>
                    <p className="text-gray-500 text-sm mt-2">{productCard.excerpt}</p>
                    <p className="font-bold mt-3">{productCard.price}</p>
                </div>
            </div>
       </>

    )
}
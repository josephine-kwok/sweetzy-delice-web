import { IProduct } from "@/types/product.type"
import {HeartPlus} from'lucide-react';

interface IProductDetailCard {
    productDetail: IProduct
}

export default function ProductDetailCard({productDetail}: IProductDetailCard) {
    return (
        <main className="flex flex-1 w-full">
            {/* product card */}
            <section className="bg-yellow-200 w-full px-90 py-10 ">
                <div className="bg-gray-200 flex justify-center  gap-10 p-5 border-1">
                    <div className="w-1/3 flex flex-col gap-5">
                        <img
                            src={productDetail.images[0]}
                            className="h-[450px] w-full object-cover"
                        />
                        <div className="grid grid-cols-4 gap-5">
                            <img
                                src={productDetail.images[0]}
                                className="h-24 w-full object-cover"
                            />
                            <img
                                src={productDetail.images[1]}
                                className="h-24 w-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="bg-blue-200 w-2/3 flex flex-col gap-10">
                        <h1>{productDetail.name}</h1>
                        <h1>{productDetail.description}</h1>
                        <h1>{productDetail.price}</h1>
                        <div className="flex gap-3">
                            <span className="bg-orange-200 px-3 py-1 rounded-lg text-sm">
                                {productDetail.tags[0]}
                            </span>
                            <span className="bg-green-200 px-3 py-1 rounded-lg text-sm">
                                {productDetail.tags[1]}
                            </span>
                        </div>
                        <HeartPlus />
                    </div>
                </div>
            </section>
        </main>

    )
}
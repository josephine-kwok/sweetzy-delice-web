"use cache"

import ProductDetailCard from "@/components/ProductDetailCard"
import { IProduct } from "@/types/product.type"

interface IProps {
    params: Promise<{ productSlug: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ProductDetailPage(props: IProps) {
    const { productSlug } = await props.params
    const resp = await fetch(`http://localhost:3000/api/products/${productSlug}`)
    const product: IProduct = await resp.json()


    return (
        <ProductDetailCard key={product._id.toString()} productDetail={product}  />
    )
}
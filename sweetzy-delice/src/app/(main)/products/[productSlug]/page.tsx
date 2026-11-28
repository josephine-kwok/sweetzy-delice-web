import Loading from "@/components/Loading"
import ProductDetailCard from "@/components/ProductDetailCard"
import { IProduct } from "@/types/product.type"
import { Suspense } from "react"

interface IProps {
    params: Promise<{ productSlug: string }>
}

async function ProductDetailContent({ params }: IProps) {
    const { productSlug } = await params

    const resp = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${productSlug}`)
    const product: IProduct = await resp.json()

    return (
        <ProductDetailCard productDetail={product}/>
    )
}

export default function ProductDetailPage(props: IProps) {
    return (
        <Suspense fallback={<Loading />}>
            <ProductDetailContent params={props.params} />
        </Suspense>
    )
}
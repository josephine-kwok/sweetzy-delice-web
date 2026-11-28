import Product from "@/server/models/Product"

interface ICtx {
  params: Promise<{productSlug: string}>
}

export async function GET(request: Request, ctx: ICtx) {
  const {productSlug} = await ctx.params
  const product = await Product.getProductDetail(productSlug)
  console.log(product);
  

  return Response.json(product, {status: 200})
}

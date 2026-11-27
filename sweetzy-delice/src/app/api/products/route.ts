import Product from "@/server/models/Product";


export async function GET(){
    const data = await Product.getProducts()
    return Response.json(data, {status: 200})
}
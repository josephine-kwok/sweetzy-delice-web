import Product from "@/server/models/Product";


export async function GET(){
    const data = await Product.getProducts()
    // console.log(data);
    
    return Response.json(data, {status: 200})
}
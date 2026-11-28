import { IProduct } from "@/types/product.type";
import { getDb } from "../config/mongodb";
import { ObjectId } from "mongodb";



export default class Product {
    static getCollection(){
        const db = getDb()
        const collection = db.collection<IProduct>("products")
        return collection
    }   

    static async getProducts(){
        const collection = this.getCollection()
        const data = await collection.find().toArray()
        
        return data
        
    }

    static async getProductDetail(slug: string){
        const collection = this.getCollection()
        const product = await collection.findOne({slug})
        return product
    }
}

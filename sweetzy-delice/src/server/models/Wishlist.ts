import { IWishlist } from "@/types/product.type"
import { getDb } from "../config/mongodb"
import { ObjectId } from "mongodb"

export default class Wishlist {
    static getCollection() {
        const db = getDb()
        const collection = db.collection<IWishlist>("wishlist")
        return collection
    }

    static async getWishlists(userId: string) {
        const collection = this.getCollection()
        const userObjId = new ObjectId(userId)
        const data = await collection.aggregate([
            {
                '$match': {
                    'userId': userObjId
                }
            }, {
                '$lookup': {
                    'from': 'products',
                    'localField': 'productId',
                    'foreignField': '_id',
                    'as': 'products'
                }
            },
            {
                $unwind: "$products"
            },
            {
                $replaceRoot: {
                    newRoot: "$products"
                }
            }
        ]).toArray()

        return data
    }

    static async addToWishLists(userId: string, productId: string) {
        const collection = this.getCollection()
        const userObjId = new ObjectId(userId)
        const productObjId = new ObjectId(productId)

        const checkWishlist = await collection.findOne({ userId: userObjId, productId: productObjId })
        if (checkWishlist) {
            throw new Error("Product already in wishlist")
        }

        const wishlist = await collection.insertOne({ userId: userObjId, productId: productObjId })
        return wishlist
    }

    static async deleteWishList(userId: string, productId: string) {
        const collection = this.getCollection()
        const userObjId = new ObjectId(userId)
        const productObjId = new ObjectId(productId)

        const deletedWishlist = await collection.deleteOne({ userId: userObjId, productId: productObjId })
        if (deletedWishlist.deletedCount === 0) {
            throw new Error("Wishlist not found")
        }

        return deletedWishlist
    }
}
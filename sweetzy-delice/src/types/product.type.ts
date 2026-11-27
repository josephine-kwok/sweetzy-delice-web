import { ObjectId } from "mongodb"


export interface IProduct {
    _id: ObjectId | string
    name: string
    slug: string
    description: string
    excerpt: string
    price: string
    tags: string[]
    thumbnail: string
    images: string[]
}
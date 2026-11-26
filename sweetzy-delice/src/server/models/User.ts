
import { ObjectId } from "mongodb"
import { getDb } from "../config/mongodb"
import { hashPassword } from "../helpers/bcrypt"
import z from 'zod'
import { IUser, IUserLogin } from "@/types/user.type"
import { BadRequestError, CustomError, UnauthorizedError } from "../helpers/CustomError"
import { compareSync } from "bcryptjs"
import { signToken } from "../helpers/jwt"
import { cookies } from "next/headers"

const userSchema = z.object({
    name: z.string().nonempty("Name required"),
    username: z.string().nonempty("Username required"),
    email: z.email(),
    password: z.string().trim().min(1, "Password required").min(5, "Password must be at least 5 characters")
})

export default class User {
    static getCollection(){
        const db = getDb()
        const collection = db.collection<IUser>("users")
        return collection
    }

    static async register(payload: IUser){
        const {name, username, email, password} = payload
        userSchema.parse({name, username, email, password})
        const collection = this.getCollection()

        const hashPass = hashPassword(password)

        const newUser = await collection.insertOne({name, username, email, password: hashPass})
        return {message: "Register berhasil"}

    }

    static async login(payload: IUserLogin): Promise<{message:string}> {
        const {email, password} = payload
        const collection = this.getCollection()

        if(!email) throw new BadRequestError("Email required")
        if(!password) throw new BadRequestError("Password required")

        const user = await collection.findOne({email})
        if(!user) throw new UnauthorizedError("Invalid email/password")

        const isPasswordValid = compareSync(password, user.password)
        if(!isPasswordValid) throw new UnauthorizedError("Invalid email/password")
        
        const token = signToken({_id: user._id, email: user.email })
        
        // set cookies
        const cookieStore = await cookies()
        cookieStore.set({
            name: "access_token",
            value: token
        })
        

        return {message: "Login succeed"}
    }

    static async getUsers(){
        const collection = this.getCollection()
        const users = await collection.find().toArray()
        return users
    }

    static async getUserById(id:string){
        const collection = this.getCollection()
        const _id = new ObjectId(id)

        const user = await collection.findOne({_id})
        return user
    }
}
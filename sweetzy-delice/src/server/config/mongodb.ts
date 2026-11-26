import { Db, MongoClient } from "mongodb";

const uri: string = process.env.MONGODB_URI || "mongodb+srv://josephinekwok168_db_user:wU54CsiYrHRUkoWa@cluster0.jtqudue.mongodb.net/"
const dbName: string = process.env.MONGODB_NAME || "sweetzy-delice"
let db: Db // type of Db

const client:MongoClient = new MongoClient(uri)

function connect(){
    db = client.db(dbName)
    return db
}

export function getDb(){
    if(!db) return connect()
    return db
}
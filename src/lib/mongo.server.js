import { MONGO_MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
import { error } from "@sveltejs/kit";

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGO_MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db('project2')



//get a folder and the information in that object
export async function getFolder(id, user_id) {
    const bson_id = EJSON.deserialize({$oid:id})

    const result = await db.collection("objects").findOne({_id: bson_id, user_id: user_id})
    console.log("HI", result)

    if (result) {
        return EJSON.serialize(result)
    }
    else {
        error(404, "Not Found")
    }
}

//get subfolders one level down from the folder with the given path
export async function getSubfolders(path, user_id) {

    //replace '/' with '\/' for regex
    path = path.replaceAll("/", "\\/")

    let regex = new RegExp(`^${path}[^\/]*$`)
    console.log("yeeeee", regex)

    //retrieve all objects that start with this path
    const result = await db.collection("objects").find({filepath: {$regex: regex}, user_id: user_id}).sort({order: 1})

    if (result) {
        return EJSON.serialize(await result.toArray())
    }
    else {
        error(404, "Not Found")
    }
}
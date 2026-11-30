import { MONGO_MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGO_MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db('project2')

export async function getWorlds(userId) {
    const worlds = await db.collection('objects').find({
        filetype: 'folder/world',
        user_id: userId
    }).toArray();
    return worlds.map((world) => EJSON.serialize(world));
}
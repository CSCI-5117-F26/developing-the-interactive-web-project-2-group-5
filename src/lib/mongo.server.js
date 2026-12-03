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

export async function getByFilepath(userId, filepath) {
    // aka all items in "folder" /filepath/, regardless of item
	const filter = {
		user_id: userId,
		filepath: { $in: [filepath] }
	};
	const matching_objs = await db.collection('objects').find(filter).toArray();

	return matching_objs.map((matching_objs) => EJSON.serialize(matching_objs));
}

export async function getUnfile(userId) {
    const files = await db.collection('objects').find({
        filepath: { $in: ['/unfiled/'] },
        //filetype: 
        user_id: userId
    }).toArray();
    return files.map((files) => EJSON.serialize(files));
}

export async function filesCollection() {
	return db.collection('objects');
}


/*
BIG NOTE!!!! for adding content
export async function addContent(userId, params blah blah){
    Make sure for filepath you grab every one of the parents, so if parent is in multiple folders, child is too!
    e.g. if parent filepath : ["/worlds/123/", "/worlds/1242/"], child now has filepath: ["/worlds/123/customfolder/", "/worlds/1242/customfolder/"]
}
*/
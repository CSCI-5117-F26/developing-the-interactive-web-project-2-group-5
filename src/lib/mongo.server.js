import { MONGO_MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient, ObjectId } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
import { error } from "@sveltejs/kit";

export const EJSON = BSON.EJSON;

export const mongo_client = new MongoClient(MONGO_MONGODB_URI);
attachDatabasePool(mongo_client);

export const db = mongo_client.db('project2')

// --------------------- GET ---------------------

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
        filepath: { $regex: '^/unfiled/' },
        //filetype: 
        user_id: userId
    }).toArray();
    return files.map((files) => EJSON.serialize(files));
}

export async function filesCollection() {
	return db.collection('objects');
}


//get a folder and the information in that object
export async function getFolder(id, user_id) {
    const bson_id = EJSON.deserialize({$oid:id})

    const result = await db.collection("objects").findOne({_id: bson_id, user_id: user_id})

    if (result) {
        return EJSON.serialize(result)
    }
    else {
        error(404, "Not Found")
    }
}

export async function getReadablePaths(userId) {
    /*
    Return a list of user readable filepaths for all folders (folder only)
    example for one folder: 
    
     {
        label: 'Worlds / MAGICAL GIRL WORLD :) / characters / unc',
        id: '6b07bb7c2ea63618ce535388'
    }
    also includes the actual file id so we don't have reverse search based on the label
    */

    const folders = await db.collection('objects').find({
        user_id: userId,
        filetype: { $regex: '^folder/' }
    }).toArray();

    const names_id_map = new Map(
        folders.map((folder) => [folder._id.toString(), folder.filename])
    );
    const folderpaths = [];
    for (const folder of folders) {
        const id = folder._id.toString();
        let parentpaths = folder.filepath;

        for (const path of parentpaths) {
            const fullpath = `${path}${id}/`;
            let label_parts = [];
            for (const part of fullpath.split('/')) {
                if (part) label_parts.push(names_id_map.get(part) ?? part);
            }
            folderpaths.push({ label: label_parts.join(' / '), id });
        }
    }
    return folderpaths;
}

// --------------------- UPDATE ---------------------

export async function updateFolderFilename(id, userId, text) {
    const bson_id = EJSON.deserialize({$oid:id})

    const result = await db.collection("objects").updateOne({_id: bson_id, user_id: userId},
        {$set:
            {filename: text}
        }
    )

    if (result) {
        return EJSON.serialize(result)
    }
    else {
        error(500, "Database update failure")
    }
}

export async function updateFolderDescription(id, userId, text) {
    const bson_id = EJSON.deserialize({$oid:id})

    const result = await db.collection("objects").updateOne({_id: bson_id, user_id: userId},
        {$set:
            {description: text}
        }
    )

    if (result) {
        return EJSON.serialize(result)
    }
    else {
        error(500, "Database update failure")
    }
}

// --------------------- CREATE ---------------------

export async function createFolder(userId, filename, folderType, parentId, description ) {
    let filetype_folder = folderType.toLowerCase() + 's';
    if (folderType == 'Story') filetype_folder = "stories";

    let parentpaths = ['/unfiled/'];

    if (parentId) {
        const parent = await getFolder(parentId, userId);

        if (parent.filetype !== 'folder' && !parent.filetype.startsWith('folder/')) {
            error(400, 'Parent is not a folder');
        }

        if (parent.filetype == 'folder/world') {
            parentpaths = [`/worlds/${parentId}/`];
        } 
        else if (parent.filetype == 'folder') {
            parentpaths = parent.filepath.map((path) => `${path}${parent.filename}/`);
        } 
        else {
            parentpaths = parent.filepath.map((path) => {
                return `${path}${parentId}/`;
            });
        }
    }

    let filepath = [];
    for (const path of parentpaths) {
        // check that filetype "folder" for new item/character/story, etc exist, if not create that category "folder"
        const category = await db.collection('objects').findOne({
            user_id: userId,
            filename: filetype_folder,
            filepath: path,
            filetype: 'folder'
        });

        if (!category) {
            const order = await db.collection('objects').countDocuments({
                user_id: userId,
                filepath: path,
                filetype: 'folder'
            }) + 1;
            await db.collection('objects').insertOne({
                user_id: userId,
                filename: filetype_folder,
                filepath: [path],
                filetype: 'folder',
                order
            });
        }

        filepath.push(`${path}${filetype_folder}/`);
    }

    const folder = {
        user_id: userId,
        filename,
        filepath,
        filetype: `folder/${folderType.toLowerCase()}`,
        created_at: new Date(),
        accessed_at: new Date(),
        description,
        preview_img: null,
        starred: false
    };

    await db.collection('objects').insertOne(folder);
    return EJSON.serialize(folder);
}

/*
BIG NOTE!!!! for adding content
export async function addContent(userId, params blah blah){
    Make sure for filepath you grab every one of the parents, so if parent is in multiple folders, child is too!
    e.g. if parent filepath : ["/worlds/123/", "/worlds/1242/"], child now has filepath: ["/worlds/123/customfolder/", "/worlds/1242/customfolder/"]
}
*/
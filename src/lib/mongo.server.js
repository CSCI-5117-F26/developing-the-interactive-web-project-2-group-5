import { MONGO_MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient, ObjectId } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
import { error } from "@sveltejs/kit";
import { deleteFileR2 } from '#lib/r2.server.js';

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

//All folders that are under the given folder -- everything that starts with /filepath/
export async function getAllSubfolders(userId, filepath) {

    filepath = filepath.replaceAll("/", "\/")

    let regex = new RegExp("^" + filepath)
    
	const filter = {
		user_id: userId,
		filepath: { $regex: regex }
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

export async function updateFolder(id, userId, data) {
    const bson_id = EJSON.deserialize({$oid:id})

    const result = await db.collection("objects").updateOne({_id: bson_id, user_id: userId},
        {$set:
            data // a statement like: {description: "cool stuff"}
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
    if (folderType == 'World'){
        filepath = ['/worlds/'];
    }
    else{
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

export async function createTextContent(userId, filename, parentId) {
    let parentpaths = ['/unfiled/'];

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

    let filepath = [];
    let order;
    for (const path of parentpaths) {
        filepath.push(`${path}`);
        order = await db.collection('objects').countDocuments({
                user_id: userId,
                filepath: path,
                filetype: 'folder'
            }) + 1
    }

    const default_text = {
    "type": "doc",
    "content": [
      {
        "type": "paragraph",
        "attrs": {
          "textAlign": null
        },
        "content": [
          {
            "type": "text",
            "text": "Add text content here!"
          }
        ]
      }
    ]
  }
    
    const object = {
        user_id: userId,
        filename,
        filepath,
        filetype: `text/richtext`,
        created_at: new Date(),
        accessed_at: new Date(),
        text_JSON: default_text,
        order: order
    }

    await db.collection('objects').insertOne(object);
    return EJSON.serialize(object);
}

export async function createRelationship(userId, subjectId1, subjectId2, description1, description2) {
    const subject1 = await getFolder(subjectId1, userId);
    const subject2 = await getFolder(subjectId2, userId);

    //check if subject is a folder
    const isNotFolderSub1 = subject1.filetype !== 'folder' && !subject1.filetype.startsWith('folder/')
    const isNotFolderSub2 = subject2.filetype !== 'folder' && !subject2.filetype.startsWith('folder/')
    if (isNotFolderSub1 || isNotFolderSub2){
        error(400, 'One or more subjects is not a folder');
    }

    //Set parent paths
    let parentpaths1 = [];

    if (subject1.filetype == 'folder/world') {
        parentpaths1 = [`/worlds/${subjectId1}/`];
    } 
    else if (subject1.filetype == 'folder') {
        parentpaths1 = subject1.filepath.map((path) => `${path}${subject1.filename}/`);
    } 
    else {
        parentpaths1 = subject1.filepath.map((path) => {
            return `${path}${subjectId1}/`;
        });
    }

    let parentpaths2 = [];

    if (subject2.filetype == 'folder/world') {
        parentpaths2 = [`/worlds/${subjectId2}/`];
    } 
    else if (subject2.filetype == 'folder') {
        parentpaths2 = subject2.filepath.map((path) => `${path}${subjesubject2ctId1.filename}/`);
    } 
    else {
        parentpaths2 = subject2.filepath.map((path) => {
            return `${path}${subjectId2}/`;
        });
    }

    //set filepaths 
    let filepath1 = [];
    for (const path of parentpaths1) {
        // check that filetype "folder" for new item/character/story, etc exist, if not create that category "folder"
        const category = await db.collection('objects').findOne({
            user_id: userId,
            filename: "relationships",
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
                filename: "relationships",
                filepath: [path],
                filetype: 'folder',
                order
            });
        }

        filepath1.push(`${path}relationships/`);
    }

    let filepath2 = [];
    for (const path of parentpaths2) {
        // check that filetype "folder" for new item/character/story, etc exist, if not create that category "folder"
        const category = await db.collection('objects').findOne({
            user_id: userId,
            filename: "relationships",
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
                filename: "relationships",
                filepath: [path],
                filetype: 'folder',
                order
            });
        }

        filepath2.push(`${path}relationships/`);
    }

    const relationship1 = {
        user_id: userId,
        filepath: filepath1,
        other_subject_id: subjectId2,
        other_subject_name: subject2.filename,
        subject_name: subject1.filename,
        filetype: `relationship`,
        created_at: new Date(),
        accessed_at: new Date(),
        description:  description1,
        other_relationship_id: '',
    };

    const relationship2 = {
        user_id: userId,
        filepath: filepath2,
        other_subject_id: subjectId1,
        other_subject_name: subject1.filename,
        subject_name: subject2.filename,
        filetype: `relationship`,
        created_at: new Date(),
        accessed_at: new Date(),
        description: description2,
        other_relationship_id: '',
    };

    let response = await db.collection('objects').insertMany([relationship1, relationship2]);

    //add the id of the other relationship to each relationship
    let rel_id1 = EJSON.deserialize({$oid:response.insertedIds[0]})
    let rel_id2 = EJSON.deserialize({$oid:response.insertedIds[1]})
 
    let update_response = await db.collection('objects').updateOne({user_id: userId, _id: rel_id1}, 
        {$set: {
            other_relationship_id: rel_id2
        }}
    )
    if (update_response.modifiedCount < 1) {
        error(500, "Failed to update relationship object")
    }
    update_response = await db.collection('objects').updateOne({user_id: userId, _id: rel_id2}, 
        {$set: {
            other_relationship_id: rel_id1
        }}
    )
    if (update_response.modifiedCount < 1) {
        error(500, "Failed to update relationship object")
    }


    return EJSON.serialize([relationship1, relationship2]);
}

/*
BIG NOTE!!!! for adding content
export async function addContent(userId, params blah blah){
    Make sure for filepath you grab every one of the parents, so if parent is in multiple folders, child is too!
    e.g. if parent filepath : ["/worlds/123/", "/worlds/1242/"], child now has filepath: ["/worlds/123/customfolder/", "/worlds/1242/customfolder/"]
}
*/


// --------------------- DELETE ---------------------

export async function deleteObject(userId, objectId) {
    const bson_id = EJSON.deserialize({$oid:objectId})

    const query = {
        user_id: userId,
        _id: bson_id
    }


    const deletedObject = await db.collection('objects').findOneAndDelete(query);

    if (!deletedObject) {
        error(500, "Failed to delete object")
    }
    
    // if it's an uploaded file, remove it from R2 too
    if (deletedObject.storage_key) await deleteFileR2(deletedObject.storage_key);

    let path = deletedObject.filepath[0] + deletedObject._id + "/"

    if (deletedObject.filetype === 'folder' || deletedObject.filetype.startsWith('folder/')){
        let children = await getAllSubfolders(userId, path);

        for (const child of children) {
            const bson_id = EJSON.deserialize({$oid:child._id.$oid})

            const query = {
                user_id: userId,
                _id: bson_id
            }

            const result = await db.collection('objects').deleteOne(query);
            
            // files inside the folder get removed from R2 too
            if (child.storage_key) await deleteFileR2(child.storage_key);

            if (result.deletedCount !== 1) {
                error(500, "Failed to delete object")
            }

        }
    }
    
}

export async function deleteRelationship(userId, objectId, otherRelId) {
    const bson_id = EJSON.deserialize({$oid:objectId})
    const other_bson_id = EJSON.deserialize({$oid:otherRelId})

    const query = {
        user_id: userId,
        _id: {$in: [bson_id, other_bson_id ]}
    }

    const response = await db.collection('objects').deleteMany(query);

    if (response.deletedCount < 2) {
        console.log("deleteRelationship", response)
        error(500, "Failed to delete object")
    }
}
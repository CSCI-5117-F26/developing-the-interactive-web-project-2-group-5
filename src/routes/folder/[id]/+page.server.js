//load function used db functions to read data
import { error } from '@sveltejs/kit';
import { getFolder, getSubfolders } from '#lib/mongo.server.js';

export async function load({params, locals}) {
    const user = 1

    const result = await getFolder(params.id, user);

    //starting path of subfolders
    const id = result._id.$oid
    const path = result.filepath + id + "/"

    const subfolders = await getSubfolders(path, user)

    return {folder: result, subfolders: subfolders};
}
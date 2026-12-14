//load function used db functions to read data
import { error } from '@sveltejs/kit';
import { getFolder, getByFilepath } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function load({ request, params, locals }) {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        userId = session.user.id;
        const result = await getFolder(params.id, userId);

        //starting path of subfolders
        const id = result._id.$oid
        const path = result.filepath + id + "/"

        const subfolders = await getByFilepath(userId, path)
        
        subfolders.sort((a, b) => a.order - b.order)

        return { folder: result, subfolders: subfolders };
    }
}
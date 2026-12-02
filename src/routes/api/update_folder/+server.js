import { updateFolderDescription, updateFolderFilename } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';

// TODO: fix this when we have auth
const userId = 1;

export async function PATCH({ locals, request}) {
    const {id, type, text} = await request.json();

    if (type == "filename"){
        const result = await updateFolderFilename(id, userId, text)

        const updated_content = text

        if (result) {
            return Response.json({updated_content}, {status: 200})
        }
        else {
            error(500, "Failed to update folder")
        }
    }
    if (type == "description"){
        const result = await updateFolderDescription(id, userId, text)

        const updated_content = text

        if (result) {
            return Response.json({updated_content}, {status: 200})
        }
        else {
            error(500, "Failed to update folder")
        }
    }

    return Response.json({status: 500})
}

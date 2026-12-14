import { updateFolder } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

// TODO: fix this when we have auth
const userId = 1;

export async function PATCH({ locals, request}) {

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;

    const {id, data} = await request.json();

    const result = await updateFolder(id, userId, data)

    if (result) {
        return Response.json({status: 200})
    }
    else {
        error(500, "Failed to update folder")
    }

}

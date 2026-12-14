import { deleteObject } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';


export async function DELETE({request}) {

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;

    const {objectId} = await request.json();

    await deleteObject(userId, objectId)

    return Response.json({status: 200})
}
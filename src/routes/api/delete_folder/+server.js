import { deleteObject, deleteRelationship } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';


export async function DELETE({request}) {

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;

    if (!userId) {
        error(401, "Unauthorized");
    }

    if (session?.session.userId != userId) {
        error(403, "Forbidden");
    }

    const {objectId, type, otherRelId} = await request.json();

    if (type == "relationship"){
        if (!otherRelId) {
            error(400), "Unable to delete item"
        }
        await deleteRelationship(userId, objectId, otherRelId)
    }
    else {
        await deleteObject(userId, objectId)
    }

    return Response.json({status: 200})
}
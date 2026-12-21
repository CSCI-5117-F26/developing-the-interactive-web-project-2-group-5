import { moveFolder } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { error } from '@sveltejs/kit';

export async function POST({ request }) {
    const session = await auth.api.getSession({
        headers: request.headers
    });
    const userId = session?.user.id;

    if (!userId) error(401, 'Unauthorized');

    if (session?.session.userId != userId) {
		error(403, "Forbidden");
	}

    const { id, oldPath, parentId } = await request.json();

    const result = await moveFolder(userId, id, oldPath, parentId);
    if (result) {
        return Response.json({status: 200})
    }
    else {
        error(500, "Failed to move folder")
    }
}

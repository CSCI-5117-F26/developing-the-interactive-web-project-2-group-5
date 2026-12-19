import { error } from '@sveltejs/kit';
import { createTextContent } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function POST({ request }) {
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

    let data;
    try {
        ({ data } = await request.json());
    } catch {
        error(400);
    }

    let { name, parentId } = data;
    if (name.length > 40) {
        name = name.substring(0,40);
    }

    const folder = await createTextContent(userId, name, parentId);

    return Response.json({ folder }, { status: 200 });
}

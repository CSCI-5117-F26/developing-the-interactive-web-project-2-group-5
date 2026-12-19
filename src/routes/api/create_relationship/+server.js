import { error } from '@sveltejs/kit';
import { createRelationship } from '#lib/mongo.server.js';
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
    };

    let data;
    try {
        ({ data } = await request.json());
    } catch {
        error(400);
    }

    let { subjectId1, subjectId2, description1 = '', description2 = ''} = data;
    if (description1.length > 200) {
        description1 = description1.substring(0,200);
    }
    if (description2.length > 200) {
        description1 = description2.substring(0,200);
    }
    if (subjectId1 === subjectId2) {
        error(400, "An item cannot have a relationship with itself")
    }
    const folder = await createRelationship(userId, subjectId1, subjectId2, description1, description2);

    return Response.json({ folder }, { status: 200 });
}

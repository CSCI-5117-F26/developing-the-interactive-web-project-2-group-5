import { error } from '@sveltejs/kit';
import { createRelationship } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function POST({ request }) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;
    let data;
    try {
        ({ data } = await request.json());
    } catch {
        error(400);
    }

    let { name, subjectId1, subjectId2, description1 = '', description2 = ''} = data;
    if (name.length > 40) {
        name = name.substring(0,40);
    }
    if (description1.length > 200) {
        description1 = description1.substring(0,200);
    }
    const folder = await createRelationship(userId, name, subjectId1, subjectId2, description1, description2);

    return Response.json({ folder }, { status: 200 });
}

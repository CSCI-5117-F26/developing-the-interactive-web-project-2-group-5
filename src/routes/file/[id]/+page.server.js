// mostly just copy pasted from Grace's code lol
import { error } from '@sveltejs/kit';
import { getFolder } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';


export async function load({ request, params}) {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        userId = session.user.id;
        const file = await getFolder(params.id, userId);
        return { file };
    } 
}
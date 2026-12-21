// mostly just copy pasted from Grace's code lol
import { error, redirect } from '@sveltejs/kit';
import { getFolder } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';


export async function load({ request, params }) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    let userId = session?.user.id;

    if (!userId) {
        redirect(302, "/account/login");
    }

    if (session?.session.userId != userId) {
        redirect(302, "/account/login");
    }


    userId = session.user.id;
    const file = await getFolder(params.id, userId);
    return { file };

}
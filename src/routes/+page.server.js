import { getUnfile } from '#lib/mongo.server.js';
import { redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

export const load = async ({ request }) => {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        userId = session.user.id;
        redirect(302, '/home')
    }
};
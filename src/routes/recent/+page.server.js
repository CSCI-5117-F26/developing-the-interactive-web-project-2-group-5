import { getRecent } from '#lib/mongo.server.js';
import { error, redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

export const load = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });

    let userId = session?.user.id;

    const itemsPerPage = 24;

    if (!userId) {
        redirect(302, "/account/login");
    }

    if (session?.session.userId != userId) {
        redirect(302, "/account/login");
    }

    const recent = await getRecent(userId, itemsPerPage);
    return { recent: recent.items, hasNext: recent.hasNext, itemsPerPage: itemsPerPage };

};

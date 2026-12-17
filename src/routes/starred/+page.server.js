import { getStarred } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export const load = async ({ request }) => {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (session) {
        userId = session.user.id;
        console.log(userId);
        const starred = await getStarred(userId);
        return { starred: starred };
    }
};

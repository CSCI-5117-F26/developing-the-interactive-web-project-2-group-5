import { getUnfile } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export const load = async ({ request }) => {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        userId = session.user.id;
        
        const unfiled = await getUnfile(userId);
        console.log('Unfiled:', unfiled);
        return { unfiled };
    }
};
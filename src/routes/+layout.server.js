import { getReadablePaths } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function load({ request, params, locals }) {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        userId = session.user.id;

		return { folder_locations: await getReadablePaths(userId)}
	}
}

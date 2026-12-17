import { getReadablePaths } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { getWorlds } from '#lib/mongo.server.js';

export async function load({ request, params, locals }) {
	let userId = null;
	const session = await auth.api.getSession({
		headers: request.headers
	});

	if (session) {
		userId = session.user.id;
	}
	const worlds = getWorlds(userId);
	const folder_locations = getReadablePaths(userId);

	return { folder_locations: folder_locations, worlds };
}

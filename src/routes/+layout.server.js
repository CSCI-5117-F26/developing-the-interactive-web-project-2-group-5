// @ts-nocheck
import { getReadablePaths } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { getWorlds } from '#lib/mongo.server.js';
export async function load({ request, params, locals, url }) {
	let userId = null;
	const session = await auth.api.getSession({
		headers: request.headers
	});

	if (session) {
		userId = session.user.id;
	}
	const worlds = await getWorlds(userId);
	const params = new URLSearchParams(window.location.search);
	const query = params.get('query');
	console.log('helo');
	console.log(query);
	return { folder_locations: await getReadablePaths(userId), worlds };
}

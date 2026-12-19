import { getFolder, getReadablePaths, getReadablePathItems } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { getWorlds } from '#lib/mongo.server.js';

export async function load({ request, url, params, locals }) {
	let userId = null;
	const session = await auth.api.getSession({
		headers: request.headers
	});

	if (session) {
		userId = session.user.id;
	}
	const worlds = getWorlds(userId);
	const folder_locations = getReadablePaths(userId, params.id);
	let source_path_items = [];
	if (userId && url.pathname.startsWith('/folder/')) {
		const folder = await getFolder(params.id, userId);
		source_path_items = await getReadablePathItems(userId, folder.filepath);
	}
	const worlds = await getWorlds(userId);
	const params = new URLSearchParams(window.location.search);
	const query = params.get('query');
	console.log('helo');
	console.log(query);

	return { folder_locations: folder_locations, source_path_items, worlds };
	
}

import { getFolder, getReadablePaths, getReadablePathItems } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { error, redirect } from '@sveltejs/kit';
import { getWorlds } from '#lib/mongo.server.js';

export async function load({ request, url, params, locals }) {
	const session = await auth.api.getSession({
		headers: request.headers
	});

	let userId = session?.user.id;

	if (!userId) {
		redirect(302, "/login");
	}

	if (session?.session.userId != userId) {
		error(403, "/login");
	}

	const worlds = getWorlds(userId);
	let folder_locations;
	if (url.searchParams.get('modal') === 'move-folder'){
		folder_locations = getReadablePaths(userId, params.id);
	}
	else{
		folder_locations = getReadablePaths(userId);
	}
	let source_path_items = [];
	if (userId && url.pathname.startsWith('/folder/')) {
		const folder = await getFolder(params.id, userId);
		source_path_items = await getReadablePathItems(userId, folder.filepath);
	}

	return { folder_locations: folder_locations, source_path_items, worlds };
}

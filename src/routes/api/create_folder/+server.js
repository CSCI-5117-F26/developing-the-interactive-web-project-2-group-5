import { error } from '@sveltejs/kit';
import { createFolder } from '#lib/mongo.server.js';

// TODO: replace this when auth is available
const userId = 1;

export async function POST({ request }) {
	let data;
	try {
		({ data } = await request.json());
	} catch {
		error(400);
	}

	const { name, folderType, parentId, description = '' } = data;
	if (name.length > 40) {
		name = name.substring(0,40);
	}
	if (description.length > 200) {
		description = description.substring(0,40);
	}
	if ((folderType == "World") && parentId) {
		error(400, 'World folders cannot be located in another folder.');
	}

	const folder = await createFolder(userId, name, folderType, parentId || null, description);

	return Response.json({ folder }, { status: 200 });
}

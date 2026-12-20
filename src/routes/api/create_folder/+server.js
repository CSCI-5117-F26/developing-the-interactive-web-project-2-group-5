import { error } from '@sveltejs/kit';
import { createFolder } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function POST({ request }) {
	const session = await auth.api.getSession({
		headers: request.headers,
	});

	let userId = session?.user.id;

	if (!userId) {
		error(401, "Unauthorized");
	}

	if (session?.session.userId != userId) {
		error(403, "Forbidden");
	}

	let data;
	try {
		({ data } = await request.json());
	} catch {
		error(400);
	}

	let { name, folderType, parentId, description = '' } = data;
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

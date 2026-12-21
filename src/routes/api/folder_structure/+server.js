import { getByFilepath } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

export async function GET({ url, request }) {
	const session = await auth.api.getSession({
		headers: request.headers,
	});
	let userId = session?.user.id;

	if (!userId) {
		error(403, "Unauthorized");
	}

	if (session?.session.userId != userId) {
		error(403, "Forbidden")
	}

	const filepath = url.searchParams.get('filepath');

	return Response.json(await getByFilepath(userId, filepath));
}

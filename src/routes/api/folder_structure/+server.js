import { getByFilepath } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function GET({ url, request }) {
	const session = await auth.api.getSession({
		headers: request.headers,
	});
	let userId = session?.user.id;

	const filepath = url.searchParams.get('filepath');

	return Response.json(await getByFilepath(userId, filepath));
}

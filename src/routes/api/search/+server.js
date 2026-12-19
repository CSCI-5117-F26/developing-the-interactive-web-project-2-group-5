import { searchQuery } from '#lib/run-query.js';
import { auth } from '#lib/auth.server.js';

export async function GET({ request, url }) {
	let userId = null;

	const session = await auth.api.getSession({
		headers: request.headers
	});

	if (session) {
		userId = session.user.id;
	}
	const searchString = url.searchParams.get('query');
	const searchResults = await searchQuery(searchString, userId);
	return Response.json(searchResults);
}

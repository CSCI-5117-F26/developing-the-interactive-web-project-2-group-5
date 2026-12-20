import { getWorlds, getUnfile } from '#lib/mongo.server.js';
import { error, redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

export const load = async ({ request }) => {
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
	
	const worlds = await getWorlds(userId);
	const unfiled = await getUnfile(userId);

	return { unfiled, worlds };
};


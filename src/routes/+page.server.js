import { getWorlds, getUnfile } from '#lib/mongo.server.js';
import { error, redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

export const load = async ({ request }) => {
	const session = await auth.api.getSession({
		headers: request.headers
	});

	let userId = session?.user.id;

	if (userId && session?.session.userId == userId) {
		redirect(302, '/home');

		// const worlds = await getWorlds(userId);
		// const unfiled = await getUnfile(userId);

		// return { unfiled, worlds };
	}
};


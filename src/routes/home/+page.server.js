import { getWorlds, getUnfile, EJSON } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { error, redirect } from '@sveltejs/kit';

export const load = async ({ request }) => {
	const session = await auth.api.getSession({
		headers: request.headers
	});

	let userId = session?.user.id;

	if (!userId) {
		redirect(302, "/account/login");
	}

	if (session?.session.userId != userId) {
		redirect(302, "/account/login");
	}

	console.log(userId);
	const worlds = await getWorlds(userId);
	const unfiled = await getUnfile(userId);
	console.log('home');
	console.log(worlds);
	return { worlds: worlds, unfiled: unfiled };
};

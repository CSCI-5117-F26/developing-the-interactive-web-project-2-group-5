import { getWorlds, getUnfile, EJSON } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';
import { error } from '@sveltejs/kit';

export const load = async ({ request }) => {
	let userId = null;

	const session = await auth.api.getSession({
		headers: request.headers
	});

	if (session) {
		userId = session.user.id;
		// console.log(userId);
		const worlds = await getWorlds(userId);
		const unfiled = await getUnfile(userId);
		// console.log('home');
		// console.log(worlds);
		return { worlds: worlds, unfiled: unfiled };
	}
};

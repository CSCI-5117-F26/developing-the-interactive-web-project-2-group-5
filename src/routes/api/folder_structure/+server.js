import { json } from '@sveltejs/kit';
import { getByFilepath } from '#lib/mongo.server.js';

// TODO: fix this when we have auth
const userId = 1;

export async function GET({ url }) {
	const filepath = url.searchParams.get('filepath');

	return json(await getByFilepath(userId, filepath));
}

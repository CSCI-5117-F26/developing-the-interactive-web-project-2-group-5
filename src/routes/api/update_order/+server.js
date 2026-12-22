import { moveOrder } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

export async function PATCH({ request }) {
	const session = await auth.api.getSession({
		headers: request.headers
	});
	let userId = session?.user.id;

	if (!userId) {
		error(401, 'Unauthorized');
	}

	if (session?.session.userId != userId) {
		error(403, 'Forbidden');
	}

	const order = await request.json();
	const ord = order.req;
	// console.log(order.req);
	// if (order == null) {
	// 	console.log('fucked');
	// }
	const result = await moveOrder(userId, ord);

	if (result) {
		return Response.json({ status: 200 });
	} else {
		error(500, 'Failed to update folder');
	}
}

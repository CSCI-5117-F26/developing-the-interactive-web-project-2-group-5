import { getNextRecent, getPreviousRecent } from '#lib/mongo.server.js';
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

    const itemsPerPage = url.searchParams.get('itemsPerPage');
    const date = url.searchParams.get('date');
    const id = url.searchParams.get('id');
    const isNext = url.searchParams.get('isNext');

    if (isNext == "true"){
        return Response.json(await getNextRecent(userId, parseInt(itemsPerPage), date, id));
    }
    else {
        return Response.json(await getPreviousRecent(userId, parseInt(itemsPerPage), date, id));
    }
}

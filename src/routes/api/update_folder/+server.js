import { updateFolderDescription, updateFolderFilename } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';

// TODO: fix this when we have auth
const userId = 1;

export async function POST({ locals, request}) {
    const {data} = await request.json();

}

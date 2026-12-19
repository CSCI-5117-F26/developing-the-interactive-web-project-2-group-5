import { json, error } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { psUpload, deleteFileR2 } from '#lib/r2.server.js';
import { getFolder, updateFolder } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';

export async function POST({ request }) {
	const { folderId, contentType } = await request.json();
	if (!contentType?.startsWith('image/')) error(400, 'Images only!');

	const session = await auth.api.getSession({ 
        headers: request.headers 
    });
	const userId = session?.user.id;

	// smol check: make sure it's this user's folder
	const folder = await getFolder(folderId, userId);
	if (!folder.filetype.startsWith('folder')) error(400, 'Not a folder');

	// saves new key on the folder + removes the old image from cloudflare
	const key = `image/${new ObjectId()}`;
	await updateFolder(folderId, userId, { preview_img: key });
	if (folder.preview_img) await deleteFileR2(folder.preview_img);

	const url = await psUpload(key, contentType);
	return json({ url, key });
}
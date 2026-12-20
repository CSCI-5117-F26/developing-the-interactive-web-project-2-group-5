import { json, error } from '@sveltejs/kit';
import { psUpload } from '#lib/r2.server.js';
import { filesCollection, createFolder } from '#lib/mongo.server.js';
import { ObjectId } from 'mongodb';
import { auth } from '#lib/auth.server.js';

function getStorageFolder(contentType) {
	if (contentType.startsWith('image/')) return 'image';
	if (contentType.startsWith('audio/')) return 'audio';
	if (contentType.startsWith('video/')) return 'video';
	if (contentType === 'application/pdf') return 'pdf';
	if (contentType.startsWith('text/')) return 'text';
	return null; // anything else isn't allowed
}

// file upload
export async function POST({ request }) {
    const { filename, contentType, description, folderId } = await request.json();
    const _id = new ObjectId();
    
    const storageFolder = getStorageFolder(contentType || '');
	if (!storageFolder) {
        error(400, 'Only audio, image, PDF, text, and video files are allowed');
	}

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;

<<<<<<< HEAD
    if (!userId) {
        error(401, "Unauthorized");
    }

    if (session?.session.userId != userId) {
        error(403, "Forbidden");
    }
    
	// referenced Aparmita's createTextContent
    // thanks Aparmita!
    // defualt unfiled
	let filepath = ['/unfiled/'];
	if (folderId) {
		const parent = await getFolder(folderId, userId); // 404s if it doesn't exist or isn't theirs
=======
    const key = `${storageFolder}/${_id}`;
>>>>>>> f7487d105c21e6032441bfca8833ed0f992be95f

	await createFolder(userId, filename, 'Media', folderId, description ?? '', _id, contentType, key);

    const url = await psUpload(key, contentType);
    return json({ url, key });
}





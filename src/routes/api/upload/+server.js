import { json, error } from '@sveltejs/kit';
import { psUpload } from '#lib/r2.server.js';
import { filesCollection, getFolder } from '#lib/mongo.server.js';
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
    
    const folder = getStorageFolder(contentType || '');
	if (!folder) {
        error(400, 'Only audio, image, PDF, text, and video files are allowed');
	}

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;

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

		if (parent.filetype !== 'folder' && !parent.filetype.startsWith('folder/')) {
			error(400, 'Parent is not a folder');
		}

		if (parent.filetype === 'folder/world') {
			filepath = [`/worlds/${folderId}/`];
		} 
        else if (parent.filetype === 'folder') {
			filepath = parent.filepath.map((path) => `${path}${parent.filename}/`);
		} 
        else {
			filepath = parent.filepath.map((path) => `${path}${folderId}/`);
		}
	}



    const key = `${folder}/${_id}`;

    const files = await filesCollection();
    await files.insertOne({
        _id,
        user_id: userId, //replace when auth's in !!!!
        filename: filename,
        filepath,
        filetype: contentType,
        storage_key: key,
        created_at: new Date(),
        accessed_at: new Date()
    });

    const url = await psUpload(key, contentType);
    return json({ url, key });
}





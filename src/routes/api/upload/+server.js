import { json, error } from '@sveltejs/kit';
import { psUpload } from '#lib/r2.server.js';
import { filesCollection } from '#lib/mongo.server.js';
import { ObjectId } from 'mongodb';
import { auth } from '#lib/auth.server.js';

function getFolder(contentType) {
	if (contentType.startsWith('image/')) return 'image';
	if (contentType.startsWith('audio/')) return 'audio';
	if (contentType.startsWith('video/')) return 'video';
	if (contentType === 'application/pdf') return 'pdf';
	if (contentType.startsWith('text/')) return 'text';
	return null; // anything else isn't allowed
}

// file upload
export async function POST({ request }) {
    const { filename, contentType } = await request.json();
    const _id = new ObjectId();

    
    const folder = getFolder(contentType || '');
	if (!folder) {
        error(400, 'Only audio, image, PDF, text, and video files are allowed');
	}

// commented out during merge just in case
//     const folder = contentType?.split('/')[0];
//     if (!['audio', 'image', 'video'].includes(folder)) {
//         error(400, 'Only audio, image, and video files are allowed');
//     }

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;


    const key = `${folder}/${_id}`;

    const files = await filesCollection();
    await files.insertOne({
        _id,
        user_id: userId, //replace when auth's in !!!!
        filename: filename,
        filepath: ['/unfiled/'], // so getUnfile() picks it up
        filetype: contentType,
        storage_key: key,
        created_at: new Date(),
        accessed_at: new Date()
    });

    const url = await psUpload(key, contentType);
    return json({ url, key });
}





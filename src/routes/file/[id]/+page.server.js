// mostly just copy pasted from Grace's code lol
import { error } from '@sveltejs/kit';
import { getFolder } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';


export async function load({ request, params}) {
    let userId = null;

    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        userId = session.user.id;
        const file = await getFolder(params.id, userId);
        return { file };


        // let isWorld = result.filetype === 'folder/world';


        // function getContentsPath() {
        //     if (isWorld) return `/worlds/${result._id['$oid']}/`;

        //     const parentPath = result.filepath ?? '/';
        //     if (result.filetype == 'folder') return `${parentPath}${result.filename}/`;
        //     return `${parentPath}${result._id.$oid}/`;
        // }

        // const response = await fetch(
        //     `/api/folder_structure?filepath=${encodeURIComponent(getContentsPath())}`
        // );
        // if (!response.ok) error(500, "Couldn't load folder");

        // const subfolders = await response.json();

        // return { folder: result, subfolders: subfolders };
    } 
}
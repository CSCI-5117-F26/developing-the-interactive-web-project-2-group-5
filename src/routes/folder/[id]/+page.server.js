//load function used db functions to read data
import { error, redirect } from '@sveltejs/kit';
import { getFolder, getByFilepath } from '#lib/mongo.server.js';
import { auth } from '#lib/auth.server.js';


export async function load({ request, params, fetch }) {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    let userId = session?.user.id;

    if (!userId) {
        redirect(302, "/account/login");
    }

    if (session?.session.userId != userId) {
        redirect(302, "/account/login");
    }


    userId = session.user.id;
    const result = await getFolder(params.id, userId);
    let isWorld = result.filetype === 'folder/world';

    function getContentsPath() {
        if (isWorld) return `/worlds/${result._id['$oid']}/`;

        const parentPath = result.filepath ?? '/';
        if (result.filetype == 'folder') return `${parentPath}${result.filename}/`;
        return `${parentPath}${result._id.$oid}/`;
    }

    const response = await fetch(
        `/api/folder_structure?filepath=${encodeURIComponent(getContentsPath())}`
    );
    if (!response.ok) error(500, "Couldn't load folder");

    const subfolders = await response.json();

    // //starting path of subfolders
    // const id = result._id.$oid
    // const path = result.filepath + id + "/"

    // const subfolders = await getByFilepath(userId, path)
    // console.log("HELO", subfolders)

    // subfolders.sort((a, b) => a.order - b.order)

    return { folder: result, subfolders: subfolders };

}
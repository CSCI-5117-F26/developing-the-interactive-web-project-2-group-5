import { updateFolder } from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';

// TODO: fix this when we have auth
const userId = 1;

export async function PATCH({ locals, request}) {

    const session = await auth.api.getSession({
        headers: request.headers,
    });
    let userId = session?.user.id;

    const {id, data} = await request.json();

    const result = await updateFolder(id, userId, data)

    if (result) {
        return Response.json({status: 200})
    }
    else {
        error(500, "Failed to update folder")
    }

}

//saving this in case stuff breaks i guess

//merge conflict incoming
// import { updateFolderDescription, updateFolderFilename } from '#lib/mongo.server.js';
// import { error } from '@sveltejs/kit';
// import { auth } from '#lib/auth.server.js';

// export async function PATCH({ locals, request }) {

//     const session = await auth.api.getSession({
//         headers: request.headers,
//     });
//     let userId = session?.user.id;

//     const { id, type, text } = await request.json();

//     if (type == "filename") {
//         const result = await updateFolderFilename(id, userId, text)

//         const updated_content = text

//         if (result) {
//             return Response.json({ updated_content }, { status: 200 })
//         }
//         else {
//             error(500, "Failed to update folder")
//         }
//     }
//     if (type == "description") {
//         const result = await updateFolderDescription(id, userId, text)

//         const updated_content = text

//         if (result) {
//             return Response.json({ updated_content }, { status: 200 })
//         }
//         else {
//             error(500, "Failed to update folder")
//         }
//     }

//     return Response.json({ status: 500 })


//merge conflict current
// import { updateFolder } from '#lib/mongo.server.js';
// import { error } from '@sveltejs/kit';

// // TODO: fix this when we have auth
// const userId = 1;

// export async function PATCH({ locals, request}) {
//     const {id, data} = await request.json();

//     const result = await updateFolder(id, userId, data)

//     if (result) {
//         return Response.json({status: 200})
//     }
//     else {
//         error(500, "Failed to update folder")
//     }
// }

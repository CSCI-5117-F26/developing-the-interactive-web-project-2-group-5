import { auth } from "#lib/auth.server.js";
import splashImg from "#lib/assets/SignupSplash.webp"
import { redirect } from "@sveltejs/kit";
/** @type {import('./$types').PageLoad} */

export const load = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers,
    });

    if (session) {
        redirect(302, '/home');
    }
    
    return { img : splashImg };
    
};
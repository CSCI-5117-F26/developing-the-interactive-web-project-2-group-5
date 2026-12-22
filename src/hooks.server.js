import { auth } from "#lib/auth.server.js";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from '@sveltejs/kit';

const PUBLIC_ROUTES = new Set(['/', '/account/login', '/account/signup']);

export async function handle({ event, resolve }) {

  const session = await auth.api.getSession({
    headers: event.request.headers,
  });

  if (session) {
    event.locals.session = session.session;
    event.locals.user = session.user;
  } 
  else {
    event.locals.session = null;
    event.locals.user = null;
  }

  // BRUH I SPENT SO LONG ON THIS ONLY TO REALIZE I'VE BEEN BLOCKING THE AUTH AHKFSDFLJD
  if (!session && !PUBLIC_ROUTES.has(event.route.id ?? '') && !event.url.pathname.startsWith('/api/auth')) {
    redirect(303, '/account/login');
  }
  else if (session && event.url.pathname === '/'){
    redirect(303, '/home');
  }

  return svelteKitHandler({ event, resolve, auth, building });
}
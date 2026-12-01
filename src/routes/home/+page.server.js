import {getWorlds, getUnfile, EJSON} from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';

// TODO: Some var that grabs userId from auth session, for now we do:
const userId = 1;

export const load = async ({ }) => {
	const worlds = await getWorlds(userId)
    const unfiled = await getUnfile(userId);
    
    return {worlds: worlds, unfiled: unfiled}
};
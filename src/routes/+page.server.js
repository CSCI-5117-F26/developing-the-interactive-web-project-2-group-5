import {getUnfile} from '#lib/mongo.server.js';
import { error } from '@sveltejs/kit';

// TODO: Some var that grabs userId from auth session, for now we do:
const userId = 1;

export const load = async ({ }) => {
    const unfiled = await getUnfile(userId)
    return {unfiled: unfiled}
};
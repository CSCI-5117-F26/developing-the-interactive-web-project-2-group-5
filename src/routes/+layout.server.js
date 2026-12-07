import { getReadablePaths } from '#lib/mongo.server.js';

const userId = 1;

export const load = async () => ({
	folder_locations: await getReadablePaths(userId)
});

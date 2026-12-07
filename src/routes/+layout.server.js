import { getReadablePaths } from '#lib/mongo.server.js';
import { getWorlds } from '#lib/mongo.server.js';

const userId = 1;

export const load = async () => {
	folder_locations: await getReadablePaths(userId);
	const worlds = await getWorlds(userId);

	// console.log(folder_locations);
	// console.log('Unfiled:', unfiled);
	console.log(worlds);
	return { worlds };
};

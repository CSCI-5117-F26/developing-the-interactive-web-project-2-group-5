import { getWorlds, getUnfile } from '#lib/mongo.server.js';

const userId = 1;

export const load = async () => {
	const unfiled = await getUnfile(userId);
	const worlds = await getWorlds(userId);

	// console.log(folder_locations);
	// console.log('Unfiled:', unfiled);
	console.log(worlds);
	return { unfiled, worlds };
};

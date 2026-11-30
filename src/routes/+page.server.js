import { getUnfile } from '#lib/mongo.server.js';

const userId = 1;

export const load = async () => {
    const unfiled = await getUnfile(userId);

    console.log('Unfiled:', unfiled);

    return { unfiled };
};
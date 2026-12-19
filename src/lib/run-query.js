import { MongoClient } from 'mongodb';
import { MONGO_MONGODB_URI } from '$app/env/private';
import { attachDatabasePool } from '@vercel/functions';
const mongo_client = new MongoClient(MONGO_MONGODB_URI);
attachDatabasePool(mongo_client);
// https://www.mongodb.com/docs/search/tutorial/?interface=driver&language=nodejs&deployment-type=atlas#build-and-run-mongodb-search-queries
// https://www.geeksforgeeks.org/mongodb/mongodb-atlas-search/

export async function searchQuery(searchString, userId) {
	try {
		await mongo_client.connect();

		const database = mongo_client.db('project2');
		const objects = database.collection('objects');

		const query = [
			{
				$search: {
					index: 'default',
					compound: {
						filter: [
							{
								equals: {
									path: 'user_id',
									value: userId
								}
							}
						],
						should: [
							{
								text: {
									query: searchString,
									path: 'filename',
									score: {
										boost: { value: 5 }
									}
								}
							},
							{
								text: {
									query: searchString,
									path: 'description'
								}
							}
						],
						minimumShouldMatch: 1
					}
				}
			},
			{
				$limit: 10
			},
			{
				$project: {
					_id: 1,
					filename: 1,
					filepath: 1,
					description: 1,
					score: { $meta: 'searchScore' }
				}
			}
		];

		const cursor = objects.aggregate(query);
		return await cursor.toArray();
	} catch (error) {
		console.error('Search failed:', error);
		throw error;
	}
}

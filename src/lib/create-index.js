// @ts-nocheck
// https://www.mongodb.com/docs/search/tutorial/?interface=driver&language=nodejs&deployment-type=atlas
import { MongoClient } from 'mongodb';
import 'dotenv/config';
// i think run this once and we chilling
// connect to your Atlas deployment
const uri = process.env.MONGO_MONGODB_URI;

const client = new MongoClient(uri);

async function run() {
	try {
		// set namespace
		const database = client.db('project2');
		const collection = database.collection('objects');

		// define your MongoDB Search index
		const index = {
			name: 'default',
			definition: {
				/* search index definition fields */
				mappings: {
					dynamic: true,
					fields: {
						description: {
							type: 'string'
						},
						filename: {
							type: 'string'
						}
					}
				}
			}
		};

		// run the helper method
		const result = await collection.createSearchIndex(index);
		console.log(result);
	} finally {
		await client.close();
	}
}

run().catch(console.dir);

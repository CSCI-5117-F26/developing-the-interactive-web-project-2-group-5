import { betterAuth } from 'better-auth';
import { db, mongo_client } from '#lib/mongo.server.js';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { ObjectId } from 'mongodb';
import welcome from './assets/welcome.json';
export const auth = betterAuth({
	database: mongodbAdapter(db, {
		client: mongo_client
	}),

	advanced: {
		database: {
			joins: true,
			validateSchema: false
		}
	},

	emailAndPassword: {
		enabled: true
	},
	databaseHooks: {
		user: {
			create: {
				after: async (user) => {
					// ids for nested stuff
					const worldId = new ObjectId();
					const characterAId = new ObjectId();
					const characterBId = new ObjectId();
					const storyOneId = new ObjectId();
					const hammerId = new ObjectId();

					// Relationship IDs
					const relationshipABId = new ObjectId();
					const relationshipBAId = new ObjectId();
					const relationshipAHammerId = new ObjectId();
					const relationshipHammerAId = new ObjectId();

					const mediaUploadId = new ObjectId();

					const now = new Date();

					await db.collection('objects').insertMany([
						//  World
						{
							_id: worldId,
							user_id: user.id,
							filename: 'Example World',
							filepath: ['/worlds/'],
							filetype: 'folder/world',
							created_at: now,
							accessed_at: now,
							description: '',
							preview_img: null,
							starred: true
						},

						// Welcome
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'Welcome',
							filepath: [`/worlds/${worldId}/`],
							filetype: 'text/richtext',
							created_at: now,
							accessed_at: now,
							text_JSON: welcome,
							order: 1
						},

						// Characters folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'characters',
							filepath: [`/worlds/${worldId}/`],
							filetype: 'folder',
							order: 1
						},

						// Character A
						{
							_id: characterAId,
							user_id: user.id,
							filename: 'Character A',
							filepath: [`/worlds/${worldId}/characters/`],
							filetype: 'folder/character',
							created_at: now,
							accessed_at: now,
							description: 'The first character',
							preview_img: null,
							starred: false
						},

						// Character B
						{
							_id: characterBId,
							user_id: user.id,
							filename: 'Character B',
							filepath: [`/worlds/${worldId}/characters/`],
							filetype: 'folder/character',
							created_at: now,
							accessed_at: now,
							description: 'the second character',
							preview_img: null,
							starred: false
						},

						// Stories folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'stories',
							filepath: [`/worlds/${worldId}/`],
							filetype: 'folder',
							order: 2
						},

						// Story One
						{
							_id: storyOneId,
							user_id: user.id,
							filename: 'Story One',
							filepath: [`/worlds/${worldId}/stories/`],
							filetype: 'folder/story',
							created_at: now,
							accessed_at: now,
							description: 'A and B go on a quest...',
							preview_img: null,
							starred: false
						},

						// Items folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'items',
							filepath: [`/worlds/${worldId}/`],
							filetype: 'folder',
							order: 3
						},

						// Hammer in items
						{
							_id: hammerId,
							user_id: user.id,
							filename: 'Hammer',
							filepath: [`/worlds/${worldId}/items/`],
							filetype: 'folder/item',
							created_at: now,
							accessed_at: now,
							description: 'this is a hammer',
							preview_img: null,
							starred: false
						},

						// Locations folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'locations',
							filepath: [`/worlds/${worldId}/`],
							filetype: 'folder',
							order: 4
						},

						// Kingdom C in location
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'Kingdom C',
							filepath: [`/worlds/${worldId}/locations/`],
							filetype: 'folder/location',
							created_at: now,
							accessed_at: now,
							description: 'Where A and B live',
							preview_img: null,
							starred: false
						},

						// Character A relationships folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'relationships',
							filepath: [`/worlds/${worldId}/characters/${characterAId}/`],
							filetype: 'folder',
							order: 1
						},

						// Character B relationships folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'relationships',
							filepath: [`/worlds/${worldId}/characters/${characterBId}/`],
							filetype: 'folder',
							order: 1
						},

						// Character A Character B relationshio
						{
							_id: relationshipABId,
							user_id: user.id,
							filepath: [`/worlds/${worldId}/characters/${characterAId}/relationships/`],
							other_subject_id: characterBId.toString(),
							other_subject_name: 'Character B',
							subject_name: 'Character A',
							filetype: 'relationship',
							created_at: now,
							accessed_at: now,
							description: 'They are friends',
							other_relationship_id: relationshipBAId
						},

						// Character B -> Character A
						{
							_id: relationshipBAId,
							user_id: user.id,
							filepath: [`/worlds/${worldId}/characters/${characterBId}/relationships/`],
							other_subject_id: characterAId.toString(),
							other_subject_name: 'Character A',
							subject_name: 'Character B',
							filetype: 'relationship',
							created_at: now,
							accessed_at: now,
							description: 'They are friends',
							other_relationship_id: relationshipABId
						},

						// Hammer relationships folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'relationships',
							filepath: [`/worlds/${worldId}/items/${hammerId}/`],
							filetype: 'folder',
							order: 1
						},

						// Character A -> Hammer
						{
							_id: relationshipAHammerId,
							user_id: user.id,
							filepath: [`/worlds/${worldId}/characters/${characterAId}/relationships/`],
							other_subject_id: hammerId.toString(),
							other_subject_name: 'Hammer',
							subject_name: 'Character A',
							filetype: 'relationship',
							created_at: now,
							accessed_at: now,
							description:
								'A uses hammer.\nSet relationships between different "folders" (items, characters, stories, locations, worlds, custom). Set different descriptions for each character\'s view on their shared relationship',
							other_relationship_id: relationshipHammerAId
						},

						// Hammer -> Character A
						{
							_id: relationshipHammerAId,
							user_id: user.id,
							filepath: [`/worlds/${worldId}/items/${hammerId}/relationships/`],
							other_subject_id: characterAId.toString(),
							other_subject_name: 'Character A',
							subject_name: 'Hammer',
							filetype: 'relationship',
							created_at: now,
							accessed_at: now,
							description: 'hammer is used by A.',
							other_relationship_id: relationshipAHammerId
						},

						// Items folder inside Story One
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'items',
							filepath: [`/worlds/${worldId}/stories/${storyOneId}/`],
							filetype: 'folder',
							order: 1
						},

						// Nail inside Story One
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'Nail',
							filepath: [`/worlds/${worldId}/stories/${storyOneId}/items/`],
							filetype: 'folder/item',
							created_at: now,
							accessed_at: now,
							description: 'nails are in Story One',
							preview_img: null,
							starred: false
						},

						// Media folder
						{
							_id: new ObjectId(),
							user_id: user.id,
							filename: 'media',
							filepath: [`/worlds/${worldId}/`],
							filetype: 'folder',
							order: 5
						},

						// Media Upload
						{
							_id: mediaUploadId,
							user_id: user.id,
							filename: 'Media Upload',
							filepath: [`/worlds/${worldId}/media/`],
							filetype: 'image/png',
							created_at: now,
							accessed_at: now,
							description: 'Upload things',
							preview_img: null,
							starred: false,
							storage_key: `image/${mediaUploadId}`
						}

					]);
				}
			}
		}
	},

	// session: {
	//     cookieCache: {
	//         enabled: true,
	//         maxAge: 5 * 60,
	//     },
	// },

	plugins: [sveltekitCookies(getRequestEvent)]
});

// YE R2 HELPER

import { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } from '$app/env/private';
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
//Presigned url, because bandwidth ptsd!!!
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';


const r2 = new S3Client({
	region: 'auto',
	endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
	credentials: {
		accessKeyId: R2_ACCESS_KEY_ID,
		secretAccessKey: R2_SECRET_ACCESS_KEY
	},

	requestChecksumCalculation: 'WHEN_REQUIRED',
	responseChecksumValidation: 'WHEN_REQUIRED'
});

// A temporary link the browser can upload ONE file to. 
export function psUpload(key, contentType) {
	return getSignedUrl(
		r2,
		new PutObjectCommand({ Bucket: R2_BUCKET, Key: key, ContentType: contentType }),
		{ expiresIn: 300 }
	);
}

// after all that fun to avoid touching this forveer we are back at it again
// at least it was super straightforward
// delete one file form the bucket
export function deleteFileR2(key) {
	return r2.send(new DeleteObjectCommand({ Bucket: R2_BUCKET, Key: key }));
}



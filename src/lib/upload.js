export async function uploadFile(file, details = {}) {
	// ask server for an upload link (it also saves the record to Mongo)
	const res = await fetch('/api/upload', {
		method: 'POST',
		body: JSON.stringify({
			filename: details.filename || file.name,
			contentType: file.type,
			description: details.description ?? '',
			folderId: details.folderId ?? null
		})
	});
	if (!res.ok) {
		throw new Error((await res.json()).message ?? 'Could not upload file.');
	}
    
	const { url, key } = await res.json();

	// send the file straight to R2
	const put = await fetch(url, {
		method: 'PUT',
		body: file,
		headers: { 'Content-Type': file.type }
	});
	if (!put.ok) throw new Error('Upload to storage failed.');

	return key;
}

// Preview img upload
// Just uploadFile but pointing it at the preview route
export async function uploadPreview(file, folderId) {
	const res = await fetch('/api/upload_preview', {
		method: 'POST',
		body: JSON.stringify({ 
			folderId, 
			contentType: file.type })
	});

	if (!res.ok) {
		throw new Error((await res.json()).message ?? 'Could not upload preview img');
	}

	const { url } = await res.json();

	const put = await fetch(url, {
		method: 'PUT',
		body: file,
		headers: { 'Content-Type': file.type }
	});
	if (!put.ok) throw new Error('Upload to storage failed.');
}
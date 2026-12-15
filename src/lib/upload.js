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
<script>
	let status = $state('');

	async function upload(e) {
		const file = e.currentTarget.files[0];
		if (!file) return;

		// ask server for upload link
		const res = await fetch('/api/upload', {
			method: 'POST',
			body: JSON.stringify({ filename: file.name, contentType: file.type })
		});

		const {url} = await res.json();

		// Send the file straight to R2 using that link
		const put = await fetch(url, {
			method: 'PUT',
			body: file,
			headers: { 'Content-Type': file.type }
		});


        if (put.ok) {
            status = 'Uploaded ' + file.name;
        } else {
            status = 'upload failed! !  !!!';
        }

	}
</script>

<div>
	<input type="file" accept="audio/*,image/*,video/*,application/pdf,.pdf,text/*,.txt" onchange={upload} />
	{#if status}<p>{status}</p>{/if}
</div>
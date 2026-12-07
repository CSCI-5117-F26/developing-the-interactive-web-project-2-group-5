<script>
	import { R2_PUBLIC_URL } from '$app/env/public';
	import realChungus from '#lib/assets/real_chungus.png';
	let { item } = $props();

	// imgs show themselves, folders/worlds show their preview imgs
	let imageKey = $derived(
		item.filetype?.startsWith('image/') ? item.storage_key : item.preview_img
	);

	// r2 public link
	let imageSrc = $derived(imageKey ? `${R2_PUBLIC_URL}/${imageKey}` : realChungus);

	// in case link don't work (like if an upload fails)
	function fallbackPlaceholder(e) {
		if (e.currentTarget.src !== realChungus) {
			e.currentTargtet.src = realChungus;
		}
	}


</script>

<div class="cell">
	<div class="card">
		<div class="card-image">
			<figure class="image is-square">
				<!-- preview img -->
				<img src={imageSrc} alt = {item.filename} onerror={fallbackPlaceholder} style="object-fit: cover;">
			</figure>
		</div>
        <!-- make view all for carcoul this make img less prominet and have a folder file thing -->

		<div class="card-content">
			<a href="/folder/{item._id.$oid}" class="title is-5">{item.filename}</a>
			<p class="subtitle is-6">
				{item.filetype.split('/')[1]}
			</p>

			<p>{item.description}</p>
		</div>
	</div>
</div>

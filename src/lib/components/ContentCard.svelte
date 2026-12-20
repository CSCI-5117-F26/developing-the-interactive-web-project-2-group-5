<script>
	import { R2_PUBLIC_URL } from '$app/env/public';
	import placeholderImg from '#lib/assets/placeholder.png';
	import pdfIcon from '#lib/assets/pdf_icon.png';
	import { categoryIcons } from '#lib/categoryIcons.js';

	let { item } = $props();
	let type = $derived(item.filetype ?? '');

	let href = $derived(item.storage_key ? `/file/${item._id.$oid}` : `/folder/${item._id.$oid}`);

	let fileUrl = $derived(item.storage_key ? `${R2_PUBLIC_URL}/${item.storage_key}` : null);
	let previewUrl = $derived(item.preview_img ? `${R2_PUBLIC_URL}/${item.preview_img}` : null);
	let categoryIcon = $derived(item.filetype === 'folder' ? (categoryIcons[item.filename] ?? 'fa-folder') : null);


	// imgs show themselves, folders/worlds show their preview imgs
	let imageKey = $derived(
		item.filetype?.startsWith('image/') ? item.storage_key : item.preview_img
	);

	// r2 public link
	let imageSrc = $derived(imageKey ? `${R2_PUBLIC_URL}/${imageKey}` : placeholderImg);

	// in case link don't work (like if an upload fails)
	function fallbackPlaceholder(e) {
		if (e.currentTarget.src !== placeholderImg) {
			e.currentTarget.src = placeholderImg;
		}
	}


</script>

<div class="cell">
	<div class="card">
		<div class="card-image">
			<figure class="image is-square">
				<!-- preview img -->
				{#if type.startsWith('image/') && fileUrl}
					<img src={imageSrc} alt = {item.filename} onerror={fallbackPlaceholder} style="object-fit: cover;"/>
				{:else if type.startsWith('video/') && fileUrl}
					<!-- the default preview img for a video is the frame at 0.1 seconds, almost like a thumbnail -->
					<!-- at least that's the idea.... -->
					<!-- preload=metadata loads only a small chunk of the file -->
					<video src="{fileUrl}#t=0.1" preload="metadata" muted playsinline style="object-fit: cover; width: 100%; height: 100%;"></video>
				{:else if type === 'application/pdf'}
					<img src={pdfIcon} alt="PDF" style="object-fit: contain;"/>
				{:else if categoryIcon}
					<!-- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset -->
					<!-- https://bulma.io/documentation/components/card/ -->
					<!-- lawd all because im too lazy to make placeholder images but I htink this was more work lol-->
					<div class="is-flex is-align-items-center is-justify-content-center has-background-light" style="position: absolute; inset: 0; border-radius: var(--bulma-card-radius) var(--bulma-card-radius) 0 0;">
						<i class="fas {categoryIcon} fa-4x has-text-grey"></i>
					</div>
				{:else if previewUrl}
					<img src={previewUrl} alt="{item.filename}" onerror = {fallbackPlaceholder} style="object-fit: cover"/>
				{:else}
					<img src={placeholderImg} alt="no preview lol" style="object-fit: cover;"/>
				{/if}
			</figure>
		</div>
        <!-- make view all for carcoul this make img less prominet and have a folder file thing -->

		<div class="card-content">
			<span>{#if item.starred}<i class="fa-solid fa-star has-text-grey-light"></i>{:else}{/if}</span>
			<a href="{href}" class="title is-5">{item.filename}</a>
			<p class="subtitle is-6">
				{item.filetype.split('/')[1]}
			</p>

			<p>{item.description}</p>
		</div>
	</div>
</div>

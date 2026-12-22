<script>
	import { R2_PUBLIC_URL } from '$app/env/public';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';
	import placeholderImg from '#lib/assets/placeholder.png';
	import pdfIcon from '#lib/assets/pdf_icon.png';
	import { categoryIcons } from '#lib/categoryIcons.js';

	import { refreshAll } from '$app/navigation';
	import { error } from '@sveltejs/kit';
	import DeleteButton from './DeleteButton.svelte';

	let { item } = $props();
	let type = $derived(item.filetype ?? '');

	let href = $derived(item.storage_key ? `/file/${item._id.$oid}` : `/folder/${item._id.$oid}`);

	let fileUrl = $derived(item.storage_key ? `${R2_PUBLIC_URL}/${item.storage_key}` : null);
	let previewUrl = $derived(item.preview_img ? `${R2_PUBLIC_URL}/${item.preview_img}` : null);
	let categoryIcon = $derived(
		item.filetype === 'folder' ? (categoryIcons[item.filename] ?? 'fa-folder') : null
	);

	let typeColor = {
		character: { fill: 'var(--blue-light)', outline: 'var(--blue-outline)' },
		item: { fill: 'var(--green-light)', outline: 'var(--green-outline)' },
		location: { fill: 'var(--yellow-light)', outline: 'var(--yellow-outline)' },
		stories: { fill: 'var(--red-light)', outline: 'var(--red-outline)' },
		world: { fill: 'var(--aqua-light)', outline: 'var(--aqua-outline)' }
	};

	let fileTypeColor = $derived(typeColor[item.filetype.split('/')[1]] ?? {fill: 'var(--purple-light)', outline: 'var(--purple-outline)'});
	
	let deleteModalActive = $state('');

	let options = $derived([
		{
			label: item.starred === true ? 'Remove from starred' : 'Add to starred',
			action: () => {
				toggleStarred();
			}
		},
		{ label: 'Delete', action: () => (deleteModalActive = 'is-active') }
	])

	async function toggleStarred(){
        const response = await fetch(`/api/update_folder`, {
                method: "PATCH",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({id: item._id.$oid, data: {starred: !item.starred}})
            })

        if (!response.ok){
            error(500, "Failed to star/unstar item")
        }
        else{
            await refreshAll(); 
        }
    }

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
		<a {href}>
			<div class="card-image">
				<figure class="image is-square">
					<!-- preview img -->
					{#if type.startsWith('image/') && fileUrl}
						<img
							src={imageSrc}
							alt={item.filename}
							onerror={fallbackPlaceholder}
							style="object-fit: cover;"
						/>
					{:else if type.startsWith('video/') && fileUrl}
						<!-- the default preview img for a video is the frame at 0.1 seconds, almost like a thumbnail -->
						<!-- at least that's the idea.... -->
						<!-- preload=metadata loads only a small chunk of the file -->
						<video
							src="{fileUrl}#t=0.1"
							preload="metadata"
							muted
							playsinline
							style="object-fit: cover; width: 100%; height: 100%;"
						></video>
					{:else if type === 'application/pdf'}
						<img src={pdfIcon} alt="PDF" style="object-fit: contain;" />
					{:else if categoryIcon}
						<!-- https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset -->
						<!-- https://bulma.io/documentation/components/card/ -->
						<!-- lawd all because im too lazy to make placeholder images but I htink this was more work lol-->
						<div
							class="is-flex is-align-items-center is-justify-content-center has-background-light"
							style="position: absolute; inset: 0; border-radius: var(--bulma-card-radius) var(--bulma-card-radius) 0 0;"
						>
							<i class="fas {categoryIcon} fa-4x has-text-grey"></i>
						</div>
					{:else if previewUrl}
						<img
							src={previewUrl}
							alt={item.filename}
							onerror={fallbackPlaceholder}
							style="object-fit: cover"
						/>
					{:else}
						<div
							class="is-flex is-align-items-center is-justify-content-center has-background-light"
							style="position: absolute; inset: 0; border-radius: var(--bulma-card-radius) var(--bulma-card-radius) 0 0;"
						>
							<i class="fas fa-border-none fa-4x has-text-grey"></i>
						</div>
					{/if}
				</figure>
			</div>
		</a>
		<!-- make view all for carcoul this make img less prominet and have a folder file thing -->

		<div class="card-content p-4">
			<div class="is-flex is-align-items-center is-justify-content-space-between truncate">
				<div class="is-flex is-align-items-center truncate title is-flex-grow-1 is-5 m-0">
					<div class="truncate" style="max-width:90%">
						<a {href}>
							<span>
								{#if item.starred}<i style="color: var(--yellow)" class="fa-solid fa-star pr-2"
									></i>{:else}{/if}
							</span>{item.filename}
						</a>
					</div>
				</div>
				<div class="is-hidden-mobile"><EllipsisMenu {options} isCard="is-card"></EllipsisMenu></div>
				<DeleteButton folder={item} bind:active={deleteModalActive} showTrigger={false} redirect={false}></DeleteButton>
			</div>

			<a {href}>
				{#if item.filetype.split('/')[1]}
					<div class="filetype-note" style="background-color: {fileTypeColor.fill}; border: 0.01em solid {fileTypeColor.outline}">
						<p class="truncate subtitle is-6 m-0" style="color: {fileTypeColor.outline}">
							{item.filetype.split('/')[1]}
						</p>
					</div>
				{/if}
				<p class="truncate pt-1">{item.description}</p>
			</a>
		</div>
	</div>
</div>

<style>
	.image > img {
		border-radius: 0;
	}

	.filetype-note {
		padding: 0.1em 0.5em;
		width: fit-content;
		border-radius: 1em;
		/* background-color: var(--yellow-light); */
/* 
		border: 0.01em solid var(--yellow-outline); */
	}
	.filetype-note > p {
		/* color: var(--yellow-outline); */
	}
</style>

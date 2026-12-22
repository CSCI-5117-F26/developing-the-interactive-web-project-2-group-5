<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	// @ts-nocheck

	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';
	import DeleteButton from './DeleteButton.svelte';
	import { refreshAll } from '$app/navigation';
	import placeholderImg from '#lib/assets/placeholder.png';
	import { error } from '@sveltejs/kit';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import { categoryIcons } from '#lib/categoryIcons.js';

	let { content, isTopLevel = false, parentId = null, children } = $props();
	let isOpen = $state(false);
	let contents = $state([]);
	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isRichText = $derived(content.filetype === 'text/richtext');
	let isCategoryFolder = $derived(content.filetype === 'folder');
	let isRelationship = $derived(content.filetype === 'relationship');
	let displayTitle = $derived(getTitle());
	let href = $derived((isCategoryFolder && parentId) ? `/folder/${parentId}#category-${content._id.$oid}`
			: isRelationship ? `/folder/${content.other_subject_id}`
			: content.storage_key ? `/file/${content._id.$oid}` : `/folder/${content._id.$oid}`
	);
	let categoryIcon = $derived(
		content.filetype === 'folder' ? (categoryIcons[content.filename] ?? 'fa-folder') : null
	);

	let deleteModalActive = $state('');

	let options = $derived([
		{
			label: content.starred === true ? 'Remove from starred' : 'Add to starred',
			action: () => {
				toggleStarred();
			}
		},
		// {
		// 	label: 'Move',
		// 	href: '?modal=move-folder',
		// 	disabled: ['folder', 'folder/world'].includes(content.filetype)
		// },
		{ label: 'Delete', action: () => (deleteModalActive = 'is-active') }
	])

	async function toggleStarred(){
        const response = await fetch(`/api/update_folder`, {
                method: "PATCH",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({id: content._id.$oid, data: {starred: !content.starred}})
            })

        if (!response.ok){
            error(500, "Failed to star/unstar item")
        }
        else{
            await refreshAll(); 
        }
    }

	function getTitle(){
		let title = content.filename;
		if (isRelationship){
			title = content.subject_name + ' & ' + content.other_subject_name;
		}
		else if (content.filename === 'customs'){
			title = 'folders';
		}
		return title;
	}

	// https://svelte.dev/docs/svelte/$derived needed to review this for a hot sec hehe
	let thumbSrc = $derived.by(() => {
		// folders/worlds: use their chosen preview image
		if (content.preview_img) {
			return `${R2_PUBLIC_URL}/${content.preview_img}`;
		}

		// uploaded images: show the image itself
		if (content.filetype?.startsWith('image/') && content.storage_key) {
			return `${R2_PUBLIC_URL}/${content.storage_key}`;
		}

		// everything else: no thumbnail (placeholder gets put instead)
		return null;
	});
	// the fallback
	let previewSrc = $derived(thumbSrc ?? placeholderImg);

	function getContentsPath(folder = content) {
		if (folder.filetype === 'folder/world') return `/worlds/${folder._id['$oid']}/`;

		const parentPath = folder.filepath[0] ?? '/';
		if (folder.filetype === 'folder') return `${parentPath}${folder.filename}/`;
		return `${parentPath}${folder._id.$oid}/`;
	}

	async function getFolderContents(folder) {
		const response = await fetch(
			`/api/folder_structure?filepath=${encodeURIComponent(getContentsPath(folder))}`
		);
		if (!response.ok) error(500, "Couldn't load folder");
		return response.json();
	}

	async function getDisplayContents(items, parentId) {
		// This funct gets rid of the "customs" category folder in the children display so that custom folders look
		// like direct children of the original folder (so it's the same level as characters, stories, etc)
		// NOTE: customs folders are displayed as "folders" in wiki view
		// Returns the array of contents to be displayed
		const displayContents = [];
		for (const item of items) {
			if (item.filetype == 'folder' && item.filename == 'customs') {
				const customContents = await getDisplayContents(await getFolderContents(item), parentId);
				for (const customContent of customContents) {
					displayContents.push(customContent);
				}
			} else {
				displayContents.push({ content: item, parentId });
			}
		}
		return displayContents;
	}

	async function toggleFolder() {
		if (isOpen == true) {
			isOpen = !isOpen;
			return;
		}

		contents = await getDisplayContents(await getFolderContents(content), content._id.$oid);
		isOpen = !isOpen;
	}

</script>

<!-- Top-level folders use a card, everything nested stays in the card and don't make new one -->
{#if isTopLevel}
	<div class="card p-3">
		<div class="card-content p-3 is-flex is-justify-content-space-between">
			<div class="text-content is-flex is-flex-grow-1 is-align-items-center">
				<div class="is-hidden-mobile">
					<a {href}>
						<!-- removing the folder pic from mobile view -->
						{#if thumbSrc}
							<figure class="image is-48x48 mr-1">
								<img src={thumbSrc} alt="" style="object-fit: cover; object-position: {content.preview_position ?? 'center'}; height: 100%;" />
							</figure>
						{:else if categoryIcon}
							<span class="icon is-large">
								<i class="fas {categoryIcon} fa-2x"></i>
							</span>
						{:else}
							<span class="icon" style="width: 48px; height: 48px;">
								<i class="fas fa-folder fa-2x"></i>
							</span>
						{/if}
					</a>
				</div>

				<div class="truncate px-4">
					<div class="is-flex">
						<span>
							{#if content.starred}<i class="fa-solid fa-star starred-item pr-2"></i>{:else}{/if}
						</span>
						{#if isCategoryFolder}
							{#if parentId}
								<a
									data-sveltekit-preload-data
									href="/folder/{parentId}#category-{content._id.$oid}"
									class="truncate title is-5"
								>
									{displayTitle}
								</a>
							{:else}
								<a {href}>
									<span class="truncate title is-5">
										{displayTitle}
									</span>
								</a>
							{/if}
						{:else}
							<a {href}>
								<div class="truncate title is-5">
									{displayTitle}
								</div>
							</a>
						{/if}
					</div>
					{#if content.description}
						<a {href}>
						<p class="truncate subtitle is-6">{content.description}</p>
						</a>
					{/if}
				</div>
			</div>

			<div class="is-hidden-mobile"><EllipsisMenu {options} isCard="is-card" ></EllipsisMenu></div>
			<DeleteButton folder={content} bind:active={deleteModalActive} showTrigger={false} redirect={false}></DeleteButton>
			<div>
				<button
					class="button is-white"
					type="button"
					onclick={toggleFolder}
					aria-expanded={isOpen}
					aria-label={isOpen}
					style="border: none;"
				>
					<span class="icon">
						<i class="fas fa-chevron-down"></i>
					</span>
				</button>
			</div>
		</div>

		{#if isOpen}
			<div class="folder-children pb-3">
				{#if contents.length === 0}
					<div class="folder-header py-2 pl-5 is-flex is-align-items-center is-gray">
						<span class="icon">
							<i class="fa-regular fa-file"></i>
						</span>
						<span>Empty folder</span>
					</div>
				{:else}
					{#each contents as item (item.content._id.$oid)}
						<ContentCardFolder content={item.content} parentId={item.parentId} />
					{/each}
				{/if}
			</div>
		{/if}
	</div>
{:else}
	<!-- each folder layer goes right slightly more (idk what happens if it gets super nested)-->
	<div class="ml-4">
		{#if isFolder}
			<div class="folder-header is-flex is-align-items-center">
				<button
					class="button is-white mr-1"
					type="button"
					onclick={toggleFolder}
					aria-expanded={isOpen}
					aria-label={isOpen}
					style="border: none;"
				>
					<span class="icon">
						<i class="fas fa-chevron-down"></i>
					</span>
				</button>

				<!-- unsure if we want a teenytiny previewimg so im keeping this commented out -->
				<!-- {#if thumbSrc}
					<figure class="image is-24x24 mr-1">
						<img src={thumbSrc} alt="" style="object-fit: cover; height: 100%;" />
					</figure> -->

				{#if categoryIcon}
					<span class="icon ">
						<i class="fas {categoryIcon}"></i>
					</span>
				{:else}
					<span class="icon">
						<i class={isOpen ? 'fas fa-folder-open' : 'fas fa-folder'}></i>
					</span>
				{/if}
				{#if isCategoryFolder && parentId}
					<a
						data-sveltekit-preload-data
						href="/folder/{parentId}#category-{content._id.$oid}"
						class="has-text-weight-bold ml-1"
					>
						{displayTitle}
					</a>
				{:else}
					<a href="/folder/{content._id.$oid}" style="white-space: nowrap; width: 100%" class="has-text-weight-bold has-text-black">
						{displayTitle}
					</a>
				{/if}
			</div>
		{:else}
			<div class="folder-header is-flex is-align-items-center ml-1">
				<button class="button is-white is-invisible" type="button" disabled>
					<span class="icon"></span>
				</button>

				{#if isRelationship}
					<span class="icon">
						<i class="fa-regular fa-note-sticky"></i>
					</span>
				<!-- img icon -->
				{:else if thumbSrc}
					<figure class="image is-32x32 mr-1">
						<img src={thumbSrc} alt="" style="object-fit: cover; height: 100%;" />
					</figure>
				{:else}
					<span class="icon">
						<i class="fa-regular fa-file-alt"></i>
					</span>
				{/if}

				{#if isRelationship}
					<a {href} class="ml-1 has-text-weight-bold has-text-black" style="white-space: nowrap; width: 100%" >{displayTitle}</a>
				{:else if isRichText && parentId}
					<!-- go to parent folder, place where it is located (do we want this logic for anything else?) -->
					<a
						data-sveltekit-preload-data
						href="/folder/{parentId}#content-{content._id.$oid}"
						class="pl-1"
					>
						{displayTitle}
					</a>
				{:else if content.storage_key}
					<a {href} class="has-text-link pl-1">{displayTitle}</a>
				{:else}
					<span class="pl-1">{content.filename}</span>
				{/if}
			</div>
		{/if}

		{#if isFolder && isOpen}
			<div class="folder-children tree-line">
				{#each contents as item (item.content._id.$oid)}
					<ContentCardFolder content={item.content} parentId={item.parentId} />
				{/each}
			</div>
		{/if}
	</div>
{/if}

<style>
	.card {
		overflow: auto;
	}

	.folder-header {
		width: 100%;
	}

	.folder-top-row .title {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.tree-line {
		margin-left: 1.2em;
		border-left: 1px solid #b8b8b8;
	}

	.icon, a {
		color: var(--text-color);
	}
	a {
		width: 100%;
	}

	@media (max-width: 678px) {
		.folder-children {
			margin-left: 0;
		}
		.text-content {
			width: 60%;
		}
		.tree-line {
			margin: 0em 1.1em;
		}
		.truncate {
			padding-left: 0em !important;
		}
	}
</style>

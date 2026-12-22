<script>
	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';

	import placeholderImg from '#lib/assets/placeholder.png';
	import EditableFolderText from '#lib/components/EditableFolderText.svelte';
	import ContentText from '#lib/components/ContentText.svelte';
	import ContentCarousel from '#lib/components/ContentCarousel.svelte';

	import { page } from '$app/state';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import DeleteButton from '#lib/components/DeleteButton.svelte';
	import { goto } from '$app/navigation';

	let { data } = $props();
	let file = $derived(data.file);
	let type = $derived(file.filetype ?? '');
	let url = $derived(`${R2_PUBLIC_URL}/${file.storage_key}`);
</script>

<div class="section">
	<div class="column is-full">
		<div class="level">
			<div class="level-left"></div>
			<div class="level-right">
				<div class="level-item">
					<!-- putting the redirect here rather than editing DeleteButton -->
					<!-- because knowing me deletebutton will break if i breathe the wrong way -->
					<DeleteButton folder={file} onDelete={() => goto('/home')} />
				</div>
			</div>
		</div>
	</div>

	<!-- TODO: image is editable here? -->
	<div class="container" style="max-width:900px;">
		<h1 class="title">
            <EditableFolderText folderId={file._id.$oid} type="filename" text={file.filename} />
        </h1>
		{#if file.description}
			<p class="subtitle">
                <EditableFolderText folderId={file._id.$oid} type="description" text={file.description}/>
            </p>
		{/if}

		<!-- just gonna use the image/video/audio elems instead of shoving all of them in an iframe -->
		<!-- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements -->
		{#if type.startsWith('image/')}
			<img src={url} alt={file.filename} style="max-width: 100%; max-height: 80vh;" />
		{:else if type.startsWith('video/')}
			<video src={url} controls style="width: 100%; max-height: 80vh;"></video>
		{:else if type.startsWith('audio/')}
			<audio src={url} controls></audio>

			<!-- iframe for pdf -->
			<!-- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe -->
		{:else if type === 'application/pdf'}
			<!-- bogus styling, change later if necessary !!!! -->
			<iframe
				src={url}
				title={file.filename}
				style="width: 100%; height: 80vh; border: 1px solid black;"
			></iframe>
		{:else}
			<!-- supposedly the sandbox attribute will help with security according to the mdn iframe docs -->
			<!-- wouldn't hurt to put in here no? -->
			<iframe
				src={url}
				sandbox=""
				title={file.filename}
				style="width: 100%; height: 80vh; border: 1px solid black;"
			></iframe>
		{/if}
	</div>
</div>

<!-- <div id="foldername" class="container has-text-centered">
    <h1 class="title">
        <EditableFolderText folderId={folder._id.$oid} type="filename" text={folder.filename}></EditableFolderText>
    </h1>
</div>
 -->

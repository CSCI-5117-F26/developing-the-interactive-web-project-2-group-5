<script>
    import ContentCardFolder from "#lib/components/ContentCardFolder.svelte";

    import real_chungus from "#lib/assets/real_chungus.png"
	import EditableFolderText from "#lib/components/EditableFolderText.svelte";
	import ContentText from "#lib/components/ContentText.svelte";
	import ContentCarousel from "#lib/components/ContentCarousel.svelte";
    import { uploadPreview } from '#lib/upload.js'; 

    import { page } from "$app/state";
    import { error } from '@sveltejs/kit';
    import { refreshAll } from "$app/navigation";
    import { R2_PUBLIC_URL } from '$app/env/public';
	import CreateTextContentModal from "#lib/components/create/CreateTextContentModal.svelte";
	import DeleteButton from "#lib/components/DeleteButton.svelte";
	import UpdateAccessedTime from "#lib/components/UpdateAccessedTime.svelte";
	import EllipsisMenu from "#lib/components/EllipsisMenu.svelte";

    let { data } = $props()

    const folder = $derived(data.folder)
    let subfolders = $derived(data.subfolders)
    let deleteModalActive = $state("")

    let showCreateTextModal = $derived(page.url.searchParams.get('modal') === 'create-textContent');
    
    function onDelete(item) {
        subfolders = subfolders.filter((folder) => folder._id != item._id);
    }

    async function toggleStarred(){
        const response = await fetch(`/api/update_folder`, {
                method: "PATCH",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({id: folder._id.$oid, data: {starred: !folder.starred}})
            })

        if (!response.ok){
            error(500, "Failed to star/unstar item")
        }
        else{
            await refreshAll(); 
        }
    }

    let previewError = $state('');

    async function changePreview(e) {
        const file = e.currentTarget.files[0];
        if (!file) return;
        previewError = '';
        try {
            await uploadPreview(file, folder._id.$oid);
            await refreshAll(); // reloading folder so image shows
        } catch (err) {
            previewError = err.message;
        }
    }

</script>

{#key subfolders}
<UpdateAccessedTime folder={folder}></UpdateAccessedTime>
{/key}

<div class="column is-full">
    <div class="level is-mobile">
        <div class="level-left"></div>
        <div class="level-right">
            <div class="level-item">
                <EllipsisMenu options={[
                    { label: folder.starred === true ? "Remove from starred" : "Add to starred", action: () => {toggleStarred()} },
                    { label: "Change folder color", action: () => {} },
                    { label: "Move", href: "?modal=move-folder", disabled: ["folder", "folder/world"].includes(folder.filetype)},
                    { label: "Delete", action: () => deleteModalActive = "is-active" }
                ]}/>
            </div>
        </div>
    </div>
</div>
<DeleteButton folder={folder} bind:active={deleteModalActive} showTrigger={false}></DeleteButton>

<!-- TODO: image is editable here? -->
<div class="container" style:width="25%">
	<figure class="image is-square">
		<img
			src={folder.preview_img ? `${R2_PUBLIC_URL}/${folder.preview_img}` : real_chungus}
			alt={folder.filename}
			style="object-fit: cover;"
		/>
	</figure>
	<label class="button is-small mt-2">
		Change image
		<input type="file" accept="image/*" onchange={changePreview} hidden />
	</label>
	{#if previewError}<p class="help is-danger">{previewError}</p>{/if}
</div>

<div id="foldername" class="container has-text-centered">
    <h1 class="title">
        <EditableFolderText folderId={folder._id.$oid} type="filename" text={folder.filename}></EditableFolderText>
    </h1>
</div>

<div id="description" class="container has-text-centered">
     <p><EditableFolderText folderId={folder._id.$oid} type="description" text={folder.description}></EditableFolderText></p>
</div>


{#each subfolders as subfolder}
    {#if subfolder.filetype == "text/richtext"}
        <ContentText content={subfolder} onDelete={onDelete}></ContentText>
    {:else if ["items", "characters", "locations", "relationships", "media"].includes(subfolder.filename)}
        {#key subfolders}
            <ContentCarousel content={subfolder}></ContentCarousel>
        {/key}
    {:else}
        <ContentCardFolder content={subfolder} isTopLevel={true} parentId={folder._id.$oid}></ContentCardFolder>
    {/if}
{/each}

{#if folder.filetype === 'folder' || folder.filetype.startsWith('folder/')}
<a class="box has-text-weight-bold is-flex is-align-items-center" href="?modal=create-textContent">
    <span class="icon mr-1"><i class="fas fa-solid fa-plus"></i></span>
    Create text content</a>
{/if}

{#if showCreateTextModal}
    <CreateTextContentModal parentId={folder._id.$oid}></CreateTextContentModal>
{/if}
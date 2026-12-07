<script>
    import ContentCardFolder from "#lib/components/ContentCardFolder.svelte";

    import real_chungus from "#lib/assets/real_chungus.png"
	import EditableFolderText from "#lib/components/EditableFolderText.svelte";
	import ContentText from "#lib/components/ContentText.svelte";
	import ContentCarousel from "#lib/components/ContentCarousel.svelte";

    let { data } = $props()

    const folder = $derived(data.folder)
    const subfolders = $derived(data.subfolders)
    
</script>

<!-- TODO: image is editable here? -->
<div class="container" style:width="25%">
    <figure class="image is-square">
        {#if folder.preview_img}
            <img src={real_chungus} alt="chungus">
        {:else}
            <span>No image</span>
        {/if}
    </figure>
</div>

<div id="foldername" class="container has-text-centered">
    <h1 class="title">
        <EditableFolderText folder={folder} type="filename"></EditableFolderText>
    </h1>
</div>

<div id="description" class="container has-text-centered">
     <p><EditableFolderText folder={folder} type="description"></EditableFolderText></p>
</div>


{#each subfolders as subfolder}
    {#if subfolder.filetype == "text/richtext"}
        <ContentText content={subfolder}></ContentText>
    {:else if subfolder.filetype in ["folder/item", "folder/character", "folder/location"]}
        <ContentCardFolder content={subfolder}></ContentCardFolder>
    {:else}
        <ContentCarousel content={subfolder}></ContentCarousel>
    {/if}
{/each}

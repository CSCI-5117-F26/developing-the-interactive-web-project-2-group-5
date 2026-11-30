<!-- The home page consisting of worlds and unfiled content  -->
<script>
    import ContentGrid from "../ContentGrid.svelte";
    import ContentCardFolder from "../ContentCardFolder.svelte";
    import Section from "../Section.svelte";
    
    let { data } = $props();
    let worlds = $derived(data.worlds);
	

</script>

<!-- I am not including navbar, desktop directory, search bar, and create new item btn; 
 I assume these are in layout.svelte and will exist across all pages -->

<div class="section">
    <Section></Section>
    <h1 class="title">WORLDS</h1>
    {#each worlds as world (world._id['$oid'])}
        <ContentCardFolder {world}/>
    {/each}

    
    <div class="columns">
    <div class="column">1</div>
    <div class="column">2</div>
    <div class="column">3</div>
    <div class="column">4</div>
    <div class="column">5</div>
    </div>
</div>
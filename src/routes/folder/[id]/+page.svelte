<!-- image [does have edit button??]-->

<!-- title [is editable]-->

<!-- decription [is editable]-->

<!-- list of subfolders (level directly below current path -> /thisOne'sPath/<stuff that is here>) -->

    <!-- sort by order https://www.mongodb.com/docs/manual/reference/method/cursor.sort/ -->

    <!-- media and relationships (others???) will be a carousel that shows the stuff inside -->


<script>
    let { data } = $props()
    console.log("hello", data)

    const folder = $derived(data.folder)
    const subfolders = $derived(data.subfolders)
    
</script>

<div id="thumb-img"></div>

<div id="foldername">
    <h1>
        {folder.filename}
    </h1>
</div>

<div id="description">
    <p>{folder.description}</p>
</div>


<!-- Temporary list of subfolders -->
<!-- stories will be a dropdown component -->
<!-- media and relationships will be a carousel -->
<!-- others? -->
 <ul>
    {#each subfolders as subfolder}
        <li>{subfolder.filename}</li>
    {/each}
 </ul>
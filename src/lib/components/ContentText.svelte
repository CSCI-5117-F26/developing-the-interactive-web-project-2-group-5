<!--
@component
Text content component that goes inside a folder
-->


<script>
	import Tiptap from "./Tiptap.svelte";


    let {content, onDelete=()=>{}} = $props();

    let item = $derived(content)

    function onDeleteContentText(){
        onDelete(content);
    }

</script>
<p id="content-{content._id.$oid}" class="title is-5 pt-4">{content.filename}</p>

<div class="box p-3">
    {#key item}
        <Tiptap item={item} onDelete={onDeleteContentText}></Tiptap>
    {/key}
</div>
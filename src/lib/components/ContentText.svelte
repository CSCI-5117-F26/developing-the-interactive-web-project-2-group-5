<!--
@component
Text content component that goes inside a folder
-->


<script>
	import Tiptap from "./Tiptap.svelte";


    let {content} = $props();

    let item = $derived(content)

</script>
<p id="content-{content._id.$oid}" class="title is-5">{content.filename}</p>

<div class="box">
    {#key item}
        <Tiptap item={item}></Tiptap>
    {/key}
</div>
<!--
@component
Text content component that goes inside a folder
-->

<!-- TODO: idk how rich text stuff works yet and don't want to do work twice so leaving this component 
    extremely bare bones for now -->

<script>
	import Tiptap from "./Tiptap.svelte";


    let {content} = $props();

    let item = $derived(content)

</script>
<p class="title is-5">{content.filename}</p>

<div class="box">
    {#key item}
        <Tiptap item={item}></Tiptap>
    {/key}
</div>
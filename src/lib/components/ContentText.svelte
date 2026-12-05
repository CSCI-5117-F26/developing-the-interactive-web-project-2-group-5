<!--
@component
Text content component that goes inside a folder
-->

<!-- TODO: idk how rich text stuff works yet and don't want to do work twice so leaving this component 
    extremely bare bones for now -->

<script>

    let {content} = $props();


</script>

<div>
    <p class="title is-5">{content.filename}</p>

    <textarea class="textarea">{content.storage_link}</textarea>
</div>
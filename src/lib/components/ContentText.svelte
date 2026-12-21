<!--
@component
Text content component that goes inside a folder
-->

<script>
	import Tiptap from './Tiptap.svelte';
	import { dragHandle } from 'svelte-dnd-action';

	let { content, move = false, onDelete = () => {} } = $props();

	let item = $derived(content);
	let item = $derived(content);

	function onDeleteContentText() {
		onDelete(content);
	}
	function onDeleteContentText() {
		onDelete(content);
	}
</script>

<p class="title is-5 pt-4">{content.filename}</p>

	{#if move}
		<div>
			<button class="button handle" type="button" use:dragHandle aria-label="drag-handle">
				<span class="icon">
					<i class=" fa-solid fa-arrows-up-down"></i>
				</span>
			</button>
		</div>
	{/if}
</div>
<div class="box p-3">
	{#key item}
		<Tiptap {item} onDelete={onDeleteContentText}></Tiptap>
	{/key}
</div>

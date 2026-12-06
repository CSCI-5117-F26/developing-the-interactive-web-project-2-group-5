<script>
	import OpenDropUp from '#lib/components/OpenDropUp.svelte';

	const addMenuItems = [
		// TODO: need to implement extra funct like add existing (rn just disabled) and the add media
		{ label: 'New folder', href: '?modal=create-folder' },
		{ label: 'New relationship', href: '?modal=create-relationship', disabled: true },
		{ label: 'File upload', href: '?modal=file-upload', disabled: true },
		{ label: 'Add existing', href: '?modal=add-existing', disabled: true },
	];
</script>

{#snippet addTrigger({ toggleDropdown })}
	<button
		type="button"
		class="button is-circle"
		aria-label="Add"
		onclick={toggleDropdown}
	>
		<span class="icon">
			<i class="fas fa-plus" aria-hidden="true"></i>
		</span>
	</button>
{/snippet}

<OpenDropUp trigger={addTrigger} items={addMenuItems} />

<style>
	.button.is-circle {
		border-radius: 50%;
		padding-left: 0;
		padding-right: 0;
		width: 2.5em;
		height: 2.5em;
	}
</style>

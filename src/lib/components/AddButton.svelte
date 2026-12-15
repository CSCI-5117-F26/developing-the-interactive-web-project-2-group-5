<script>
	import OpenDropUp from '#lib/components/OpenDropUp.svelte';

	const addMenuItems = [
		// TODO: need to implement extra funct like add existing (rn just disabled) and the add media
		{ label: 'Create Item', href: '?modal=create-folder' },
		// { label: 'New relationship', href: '?modal=create-relationship', disabled: true },
		{ label: 'File upload', href: '?modal=file-upload' },
		{ label: 'Add existing', href: '?modal=add-existing', disabled: true }
	];
</script>

{#snippet addTrigger({ toggleDropdown })}
	<button type="button" class="button is-circle is-primary has-text-white" aria-label="Add" onclick={toggleDropdown}>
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
		width: 3em;
		height: 3em;
	}
</style>

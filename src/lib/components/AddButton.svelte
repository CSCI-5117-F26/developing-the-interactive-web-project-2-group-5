<script>
	const addMenuItems = [
		// TODO: need to implement extra funct like add existing (rn just disabled) and the add media
		{ label: 'New', href: '?modal=create-folder' },
		// { label: 'New relationship', href: '?modal=create-relationship', disabled: true },
		{ label: 'File upload', href: '?modal=file-upload' },
		{ label: 'Add from camera', href: '?modal=camera' },
		// { label: 'Add existing', href: '?modal=add-existing', disabled: true }
	];

	let dropdownOpen = $state(false);

	function toggleDropdown() {
		dropdownOpen = !dropdownOpen;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (idk which one it needs..) -->
<div class="dropdown is-up is-right is-hoverable" class:is-active={dropdownOpen} 
	onmouseenter={toggleDropdown} onmouseleave={toggleDropdown} aria-label="dropdown" aria-haspopup="true">
	<div class="dropdown-trigger">
		<button type="button" class="button is-circle is-primary has-text-white" 
			aria-label="Add" aria-haspopup="true">
			<span class="icon">
				<i class="fas fa-plus" aria-hidden="true"></i>
			</span>
		</button>
	</div>

	{#if dropdownOpen}
		<div class="dropdown-menu" role="menu">
			<div class="dropdown-content">
				{#each addMenuItems as item}
					{#if item.disabled}
						<button class="dropdown-item has-text-grey-light" type="button" disabled >
							{item.label}
						</button>
					{:else}
						<a class="dropdown-item" href={item.href} >
							{item.label}
						</a>
					{/if}
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.button.is-circle {
		border-radius: 50%;
		padding-left: 0;
		padding-right: 0;
		width: 4em;
		height: 4em;
		background-color: var(--text-color);
	}


</style>

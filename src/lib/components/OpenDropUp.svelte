<!--
@component
Dropdown/up bar that can be attached to any button to make kinda like a tooltip looking popup that you can select an item from

e.g used in the add button
-->
<script>
	let { trigger, items = [] } = $props();
	let dropdownOpen = $state(false);

	function toggleDropdown() {
		dropdownOpen = !dropdownOpen;
	}
</script>

<div class="dropdown is-up is-right" class:is-active={dropdownOpen}>
	<div class="dropdown-trigger">
        <!-- Add in the trigger snippet, aka the button or whatever we want to attach as trigger for dropup down thing -->
		{@render trigger({ toggleDropdown, dropdownOpen })} 
	</div>

	{#if dropdownOpen}
		<div class="dropdown-menu" role="menu">
			<div class="dropdown-content">
				{#each items as item}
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

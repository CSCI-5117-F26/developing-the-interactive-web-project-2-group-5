<script>
	let search = $state('');
</script>

<search class="px-4 py-3">
	<form method="POST">
		<div class="field">
			<p class="control has-icons-left has-icons-right">
				<input bind:value={search} class="input" type="text" placeholder="Search" />
				<span class="icon is-small is-left">
					<i class="fa-solid fa-magnifying-glass"></i>
				</span>
			</p>
		</div>
	</form>
</search>

<style>
	search {
		position: sticky;
		align-items: flex-start;
		width: 100%;
		top: 0; 
		z-index: 100;
		background-color: var(--background-color2);
	}
	input {
		background-color: transparent;
		border: none;
		box-shadow: none;
	}
	input:active, input:focus{
		border: none !important;
		box-shadow: none !important;
		outline: none;
	}


	.control:focus-within .icon {
		color: var(--text-color2) !important;
	}
</style>

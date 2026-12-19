<script>
	let search = $state('');
</script>

<search class="p-4">
	<form method="GET">
		<div class="field">
			<p class="control has-icons-left has-icons-right">
				<input bind:value={search} class="input" name="query" type="text" placeholder="Search" />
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
		background-color: transparent;
	}
</style>

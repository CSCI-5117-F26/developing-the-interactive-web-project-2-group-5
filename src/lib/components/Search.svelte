<script>
	let search = $state('');
</script>

<search class="p-4">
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
	}
	input {
		background-color: var(--primary-color);
	}
	input::placeholder {
		color: white;
	}
</style>

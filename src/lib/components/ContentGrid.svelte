<!--
@component
The equally spaced grid of content populating
unfiled content, recents, and starred.
-->

<script>
	let { contents = [] } = $props();
</script>

<div class="fixed-grid has-2-cols-mobile has-4-cols-desktop">
	<div class="grid">
		{#each contents as item (item._id.$oid)}
			<div class="cell">
				<div class="card">
					<div class="card-image">
						<figure class="image is-square">
							{#if item.preview_img}
								<img src={item.preview_img} alt={item.filename} />
							{:else}
								<span>No image</span>
							{/if}
						</figure>
					</div>

					<div class="card-content">
						<p class="title is-5">{item.filename}</p>

						<p class="subtitle is-6">
							{item.filetype.split('/')[1]}
						</p>

						<p>{item.description ?? ''}</p>
					</div>
				</div>
			</div>
		{:else}
			<p>Nothing found.</p>
		{/each}
	</div>
</div>

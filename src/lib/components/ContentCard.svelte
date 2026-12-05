<script>
	let { item } = $props();
</script>

<div class="cell">
	<div class="card">
		<div class="card-image">
			<figure class="image is-square">
			<!-- TODO: add thumbnail cropping mechanism -->
				{#if item.preview_img}
					<p>imge to nbe come</p>
					<!-- <img src={item.preview_img} alt={item.filename} /> -->
				{:else}
					<span>No image</span>
				{/if}
			</figure>
		</div>
        <!-- make view all for carcoul this make img less prominet and have a folder file thing -->

		<div class="card-content">
			<a href="/folder/{item._id.$oid}" class="title is-5">{item.filename}</a>
			<p class="subtitle is-6">
				{item.filetype.split('/')[1]}
			</p>

			<p>{item.description}</p>
		</div>
	</div>
</div>

<script>

	let { item } = $props();
    
</script>

<div class="cell">
	<div class="card">
		<div class="card-content">
			<p class="title is-5">{item.filename}</p>
			<p class="subtitle is-6">
				{item.subject_name} & {item.other_subject_name}
			</p>

			<p>{item.description}</p>

            <a href="/folder/{item.other_subject_id}">See related item</a>
		</div>
	</div>
</div>
<script>
	import DeleteButton from "./DeleteButton.svelte";
	import EditableFolderText from "./EditableFolderText.svelte";


	let { item } = $props();
    
</script>

<div class="cell">
	<div class="card">
		<div class="card-content">
			<p class="title is-5">
				{item.subject_name} & {item.other_subject_name}
			</p>

			<div>
				<EditableFolderText folderId={item._id.$oid} type="description" text={item.description}></EditableFolderText>
			</div>

			<div class="level">
				<div class="level-left">
					<div class="level-item">
						<a href="/folder/{item.other_subject_id}">See related item</a>
					</div>
				</div>

				<div class="level-right">
					<div class="level-item">
						<DeleteButton folder={item}></DeleteButton>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

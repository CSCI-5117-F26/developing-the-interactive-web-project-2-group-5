<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import SelectAddFolder from '#lib/components/create_folder/SelectAddFolder.svelte';
	import CreateFolderModal from '#lib/components/create_folder/CreateFolderModal.svelte';
	let { data } = $props();
</script>

<ContentGrid contents={data.unfiled} />


<CreateFolderModal ></CreateFolderModal>

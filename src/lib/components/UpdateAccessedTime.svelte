<script>
	import { onMount } from "svelte";
    import { error } from "@sveltejs/kit";

    let {folder} = $props()

    let folderId = $derived(folder._id)

    onMount(async () => {
        const response = await fetch(`/api/update_folder`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({id: folderId, data: {accessed_at: new Date()}})
        })
    
        if (!response.ok){
            error(500, "Failed to update text")
        }

    })

</script>
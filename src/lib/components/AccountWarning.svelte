<script>
    let { children } = $props();
</script>

<div class="is-flex notification is-danger">
    {#if children} 
	    {@render children()}
    {/if}
</div>

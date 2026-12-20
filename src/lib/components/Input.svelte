<script>
	let { children, value = $bindable(''), ...restProps } = $props();
</script>

<div class="field">
	<div class="control">
        <label class="label">{children}</label>
		<input bind:value {...restProps}/>
	</div>
</div>

<script>
	import { beforeNavigate, goto } from '$app/navigation';

    // https://github.com/sveltejs/kit/discussions/10335
	beforeNavigate((navigation) => {
		if (!navigation.to) {
			goto('/home');
		}
	});

</script>

<div class="is-flex is-align-items-center back py-2 px-4">
	<button class="button p-2" aria-label="back" onclick={() => window.history.back()}>
		<span>
			<i class="fas fa-chevron-left"></i>
		</span>
	</button>
    <p>Back</p>
</div>

<style>
	button {
		background-color: transparent;
        border: none;
		box-shadow: none;
		z-index: 102;
	}
    .back {
        width: 100%;
        background-color: var(--background-color2);
    }
</style>

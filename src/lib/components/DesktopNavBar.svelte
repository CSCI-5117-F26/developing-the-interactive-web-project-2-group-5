<!--
@component
desktop nav bar-->

<script>
	// let { content } = $props();
</script>

<div class="content is-hidden-mobile">
	<h1 class="m-4">CURIO</h1>
	<aside class="menu">
		<a href="/home" class="menu-label">Home</a>
		<a class="menu-label" href="/recent">Recent</a>
		<a class="menu-label" href="/starred">Starred</a>
		<p class="menu-label">Worlds</p>
		<ul class="menu-list">
			<li>sdfds</li>
		</ul>
	</aside>
</div>

<style>
	.menu-label {
		display: block;
		margin: 0;
		align-items: stretch;
	}
	.menu {
		padding: 20px;
	}

	.content {
		position:sticky;
		top:0;
		background-color: aqua;
		width: 15%;
		display: flex;
		flex-direction: column;
		min-height: 100dvh;
		padding: 0;
		margin: 0;
	}
</style>

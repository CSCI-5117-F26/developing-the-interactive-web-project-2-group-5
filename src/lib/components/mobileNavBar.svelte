<!--
@component
mobile navbar
-->
<nav class="is-flex is-justify-content-space-around is-align-items-center mobile-nav">
	<a href="/home">Home</a>
	<a href="/recent">Recent</a>
	<a href="/starred">Starred</a>
</nav>

<style>
	.mobile-nav {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		padding: 15px;

		z-index: 100;
	}
</style>

<!--
@component
mobile navbar
-->
<nav class="p-4 is-flex is-justify-content-space-around is-align-items-center is-hidden-tablet is-hidden-desktop mobile-nav">
	<a href="/home">Home</a>
	<a href="/recent">Recent</a>
	<a href="/starred">Starred</a>
	<a href="/settings">Settings</a>
</nav>

<style>
	.mobile-nav {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 100%;
		z-index: 100;
		background-color: white;
	}
</style>

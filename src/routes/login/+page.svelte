<script>
	import { authClient } from '#lib/auth.client.js';
	import heroImg from '#lib/assets/HeroImg.webp';
	import { goto } from '$app/navigation';

	// let username = $state('');
	let email = $state('');
	let password = $state('');

	async function login() {
		const res = await authClient.signIn.email(
			{
				email: email,
				password: password,
				callbackURL: "/home",
			},
			{
				onSuccess: () => {
					goto('/home');
				},
				onError: () => {
					console.log("ERROR: Failed to log in");
				}
			}
		);
	}

</script>

<div class="columns">
	<div class="column is-flex is-justify-content-center is-align-items-center container p-4">
		<div>
			<form class="px-6">
				<h1 class="is-size-3 has-text-centered has-text-weight-bold" style="display:block">
					Login
				</h1>
				<p class="pb-5 has-text-centered">Welcome back! Log in and return where you left off.</p>
				<div class="field">
					<div class="control">
						<input
							class="input"
							bind:value={email}
							name="email"
							type="email"
							placeholder="Enter your email"
						/>
					</div>
				</div>

				<div class="field">
					<div class="control">
						<input
							class="input"
							bind:value={password}
							name="password"
							type="password"
							placeholder="Enter your password"
						/>
					</div>
				</div>

				<div class="has-text-right">
					<a>Forgot password?</a>
				</div>

				<div class="field py-3">
					<button class="is-fullwidth button is-primary" onclick={login}>Login</button>
				</div>

				<span class="has-text-centered">
					<p>Don't have an account? <a href="/signup">Signup here</a></p>
				</span>
			</form>
		</div>
	</div>
	<div
		class="column is-hidden-mobile"
		style="background-image: url({heroImg}); background-size:cover; background-repeat: no-repeat; background-position: top left;"
	></div>
</div>

<style>
	.container {
		height: 100vh;
	}
</style>

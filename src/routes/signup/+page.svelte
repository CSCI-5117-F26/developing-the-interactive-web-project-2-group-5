<script>
	import { authClient } from '#lib/auth.client.js';
	import heroImg from '#lib/assets/HeroImg.webp';
	import { goto } from '$app/navigation';
	import { redirect } from '@sveltejs/kit';

	// let username = $state('');
	let email = $state('');
	let password = $state('');

	async function signUp() {
		const res = await authClient.signUp.email(
			{
				email: email,
				name: '',
				password: password,
				callbackURL: '/home'
			},
			{
				onRequest: (ctx) => {},
				onSuccess: (ctx) => {
					goto('/home');
				},
				onError: (ctx) => {
					alert('Error');
				}
			}
		);
	}
</script>

<div class="columns">
	<div class="column is-flex is-justify-content-center is-align-items-center container p-4">
		<div>
			<form class="px-6">
				<h1 class="is-size-3 has-text-centered has-text-weight-bold" style="display:block">Signup</h1>
				<p class="pb-5 has-text-centered">
					Create an account and dive right in to your first world!
				</p>
				<!-- <div class="field">
				<label class="label">Username</label>
				<div class="control">
					<input
						class="input"
						bind:value={username}
						name="username"
						type="text"
						placeholder="e.g. Fat Chungus"
					/>
				</div>
			</div> -->
				<div class="field">
					<div class="control">
						<input
							class="input"
							bind:value={email}
							name="email"
							type="email"
							placeholder="Enter your email address"
						/>
					</div>
				</div>

				<div class="field">
					<div class="control">
						<input
							bind:value={password}
							class="input"
							name="password"
							type="password"
							placeholder="Enter your password"
						/>
					</div>
				</div>

				<div class="field">
					<button class="is-fullwidth button is-primary" onclick={signUp}>Create Account</button>
				</div>

				<span class="has-text-centered">
					<p>Already have an account? <a href="/login">Login here</a></p>
				</span>
			</form>
		</div>
	</div>

	<div
		class="column is-hidden-mobile"
		style="background-image: url({heroImg}); background-size:cover; background-repeat: no-repeat; background-position: top left"
	></div>
</div>

<style>
	.container {
		height: 100vh;
	}
</style>

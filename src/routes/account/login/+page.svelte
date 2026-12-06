<script>
	import { authClient } from '#lib/auth.client.js';
	import { goto } from '$app/navigation';
	import Input from '#lib/components/Input.svelte';

	let email = $state('');
	let password = $state('');
	let rememberMe = $state(false);

	let isFormValid = $derived(email && password);


	async function login() {
		const res = await authClient.signIn.email(
			{
				email: email,
				password: password,
				callbackURL: '/home',
				rememberMe: rememberMe,
			},
			{
				onSuccess: () => {
					goto('/home');
				},
				onError: () => {
					console.log('ERROR: Failed to log in');
				}
			}
		);
	}
</script>

<h1 class="is-size-3 has-text-centered has-text-weight-bold" style="display:block">
	Welcome back!
</h1>
<p class="pb-5 has-text-centered">New ideas await! Log in and return where you left off.</p>

<Input class="input" bind:value={email} name="email" type="email" placeholder="Enter your email"
></Input>

<Input
	class="input"
	bind:value={password}
	name="password"
	type="password"
	placeholder="Enter your password"
></Input>

<div class="is-flex">
	<div class="is-flex-grow-1">
		<label>
			<input type="checkbox" name="rememberMe" bind:checked={rememberMe} />
			Remember me
		</label>
	</div>
	<div>
		<a>Forgot password?</a>
	</div>
</div>

<div class="field py-3">
	<button disabled={!isFormValid} class="is-fullwidth button is-primary" onclick={login}>Login</button>
</div>

<span class="has-text-centered">
	<p>Don't have an account? <a href="./signup">Signup here</a></p>
</span>

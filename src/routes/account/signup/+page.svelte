<script>
	import { authClient } from '#lib/auth.client.js';
	import { goto } from '$app/navigation';
	import Input from '#lib/components/Input.svelte';

	let email = $state('');
	let password = $state('');
	let rePassword = $state('');

	let isFormValid = $derived(email && password && rePassword);

	async function signUp() {
		const res = await authClient.signUp.email(
			{
				email: email,
				name: '',
				password: password,
				callbackURL: '/home'
			},
			{
				onSuccess: () => {
					goto('/home');
				},
				onError: (ctx) => {
					alert(ctx.error.message);
				}
			}
		);
	}
</script>

<h1 class="is-size-3 has-text-centered has-text-weight-bold" style="display:block">
	Greetings, traveler!
</h1>
<p class="pb-5 has-text-centered">Create an account and dive right in to your first world.</p>

<Input
	class="input"
	bind:value={email}
	name="email"
	type="email"
	placeholder="Enter your email address"
></Input>

<Input
	bind:value={password}
	class="input"
	name="password"
	type="password"
	placeholder="Enter a password"
></Input>

<Input
	bind:value={rePassword}
	class="input"
	name="password"
	type="password"
	placeholder="Re-enter password"
></Input>


<div class="field">
	<button disabled={!isFormValid} class="is-fullwidth button is-primary" onclick={signUp}>Create Account</button>
</div>

<span class="has-text-centered">
	<p>Already have an account? <a href="./login">Login here</a></p>
</span>

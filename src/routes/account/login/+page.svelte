<script>
	import { authClient } from '#lib/auth.client.js';
	import { goto } from '$app/navigation';
	import Input from '#lib/components/Input.svelte';
	import AccountWarning from '#lib/components/AccountWarning.svelte';

	let email = $state('');
	let password = $state('');
	let rememberMe = $state(false);

	let isFormValid = $derived(email && password);

	const ERROR_CODES = {
		INVALID_EMAIL: 'Invalid email or password.',
		INVALID_EMAIL_OR_PASSWORD: 'Incorrect email or password.'
	};

	let invalid = $state(false);
	let errorMsg = $state('');

	function clearMsg() {
		invalid = false;
		errorMsg = '';
	}

	async function login(event) {
		event.preventDefault();
		const res = await authClient.signIn.email(
			{
				email: email,
				password: password,
				callbackURL: '/home',
				rememberMe: rememberMe
			},
			{
				onSuccess: () => {
					goto('/home');
				},
				onError: (ctx) => {
					invalid = true;
					errorMsg = ERROR_CODES[ctx.error.code] || 'Something went wrong! Please try again later.';
					return;
				}
			}
		);
	}
</script>

{#if invalid}
	<AccountWarning><button class="delete" onclick={clearMsg}></button>{errorMsg}</AccountWarning>
{/if}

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
	<button disabled={!isFormValid} class="is-fullwidth button is-primary" onclick={login}>
		Login
	</button>
</div>

<span class="has-text-centered">
	<p>Don't have an account? <a href="./signup">Signup here</a></p>
</span>

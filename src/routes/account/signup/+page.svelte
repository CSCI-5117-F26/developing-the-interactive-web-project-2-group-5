<script>
	import { authClient } from '#lib/auth.client.js';
	import { goto } from '$app/navigation';
	import Input from '#lib/components/Input.svelte';
	import AccountWarning from '#lib/components/AccountWarning.svelte';

	const session = $derived(authClient.useSession());
	if (session.data) {
		goto('/home');
	}

	const ERROR_CODES = {
		INVALID_EMAIL: 'Invalid email',
		VALIDATION_ERROR: 'Invalid email',
		PASSWORD_TOO_SHORT: 'Password is too short. Minimum is 8 characters.',
		PASSWORD_TOO_LONG: 'Password is too long. Maximum is 128 characters',
		USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'An account with this email already exists.'
	};

	let email = $state('');
	let password = $state('');
	let rePassword = $state('');

	let isFormValid = $derived(email && password && rePassword);
	let invalid = $state(false);
	let errorMsg = $state('');

	function clearMsg() {
		invalid = false;
		errorMsg = '';
	}

	async function signUp(event) {
		event.preventDefault();
		if (password != rePassword) {
			invalid = true;
			errorMsg = 'Passwords do not match';
			return;
		}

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
				onError: async (ctx) => {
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

<a class="is-flex is-align-items-center pb-6" aria-label="back-to-splash" href="/">
	<i class="fa-solid fa-chevron-left"></i> Back
</a>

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
	<button disabled={!isFormValid} class="is-fullwidth button is-primary" onclick={signUp}>
		Create Account
	</button>
</div>

<span class="has-text-centered">
	<p>Already have an account? <a href="./login">Login here</a></p>
</span>

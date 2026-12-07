<script>
    import { authClient } from "#lib/auth.client.js";
	import { signInEmail, signUpEmail } from "better-auth/api";
    import { goto } from "$app/navigation";
	import { error, invalid } from "@sveltejs/kit";

    async function logout() {
        const res = await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    goto("/account/login");
                },
                onError: () => {
                    console.log("ERROR: Failed to log out.");
                }
            }
        }); 
    }

</script>

<div class="field">
	<button class="is-fullwidth button is-primary" onclick={logout}>Logout</button>
</div>

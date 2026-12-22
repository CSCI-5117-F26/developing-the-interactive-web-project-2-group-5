<!--
@component
Generic ... menu with any set of options, which can either take in input with an action, or a link with href
-->
<script>
    let { options = [], isCard="" } = $props();
    let open = $state(false);

    function toggleMenu() {
        open = !open;
        // let popover = document.getElementById("popover");
        // popover?.showPopover();
    }
</script>

<div class="dropdown is-right" class:is-active={open}>
    <div class="dropdown-menu {isCard}" role="menu">
        <div id="popover" popover class="dropdown-content">
            {#each options as option}
            {#if option.disabled}
            <button class="dropdown-item has-text-grey-light" type="button" disabled>
                {option.label}
            </button>
            {:else if option.href}
            <a class="dropdown-item" href={option.href} onclick={() => open = false}>
                {option.label}
            </a>
            {:else}
            <button class="dropdown-item" type="button" onclick={() => {open = false; option.action();}}>
                {option.label}
            </button>
            {/if}
            {/each}
        </div>
    </div>
    <div class="dropdown-trigger">
        <button class="button has-background-black" type="button" aria-label="options" aria-haspopup="true" aria-expanded={open} onclick={toggleMenu}>
            <span class="icon has-text-white">
                <i class="fas fa-ellipsis-h" aria-hidden="true"></i>
            </span>
        </button>
    </div>
</div>

<style>
    .button {
        border: none;
        box-shadow: none;
    }

    /* Jank solution for now */
    .is-card {
        position: fixed;
    }

    /* .popover {
        position: absolute;
        position-anchor: --owner;
        left: anchor(right);
        top: anchor(bottom);
    }

    .dropdown-trigger {
        z-index: 100;
        position: relative;
        anchor-name: --owner;
    } */

</style>

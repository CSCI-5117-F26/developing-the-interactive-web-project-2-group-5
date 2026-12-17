<!--
@component
Pick a color one of 12
-->
<script>
    let {
        onSelect = () => {},
        active = $bindable(""),
        showTrigger = true,
        initialColor = "#FF6B6B"
    } = $props();

    const colors = [
        "#FF6B6B",
        "#FF8E72",
        "#FFB86C",
        "#FFD166",
        "#D4E157",
        "#A8D672",
        "#6BCB77",
        "#4ECDC4",
        "#5BC0EB",
        "#6C9EFF",
        "#9B8CFF",
        "#C792EA"
    ];

    let selectedColor = $state(initialColor);

    function openModal() {
        selectedColor = initialColor;
        active = "is-active";
    }

    function closeModal() {
        active = "";
    }

    function selectColor(color) {
        selectedColor = color;
        onSelect(color);
        closeModal();
    }
</script>

{#if showTrigger}
    <button class="button is-primary" onclick={openModal}>
        Choose Color
    </button>
{/if}

<div class="modal {active} not-modal-on-mobile">
    <div class="modal-background" onclick={closeModal}></div>

    <div class="modal-card">
        <header class="modal-card-head">
            <p class="modal-card-title">Choose a Color</p>
        </header>

        <section class="modal-card-body">
            <div class="color-grid">
                {#each colors as color}
                    <button
                        class="color-button"
                        class:selected={selectedColor === color}
                        style:background-color={color}
                        aria-label={color}
                        aria-pressed={selectedColor === color}
                        onclick={() => selectColor(color)}
                    >
                        {#if selectedColor === color}
                            ✓
                        {/if}
                    </button>
                {/each}
            </div>
        </section>

        <footer class="modal-card-foot">
            <button class="button" onclick={closeModal}>
                Cancel
            </button>
        </footer>
    </div>
</div>

<style>
    .modal {
        z-index: 101;
    }

    .color-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
    }

    .color-button {
        height: 55px;
        border: 3px solid transparent;
        border-radius: 6px;
        cursor: pointer;
        color: white;
        font-size: 22px;
        font-weight: bold;
    }

    .color-button.selected {
        border: 3px solid #363636;
        outline: 2px solid #363636;
        outline-offset: 2px;
    }

    .color-button:hover {
        filter: brightness(0.9);
    }

    @media screen and (max-width: 768px) {
        .modal.not-modal-on-mobile .modal-card,
        .modal.not-modal-on-mobile .modal-card-head,
        .modal.not-modal-on-mobile .modal-card-foot,
        .modal.not-modal-on-mobile .modal-card-body {
            width: 85%;
            max-height: 50%;
            margin: 0 auto;
            display: block;
        }
    }
</style>
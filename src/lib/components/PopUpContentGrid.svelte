<script>
	import ContentGrid from "./ContentGrid.svelte";

    let {active=$bindable(), title, folders} = $props()
</script>

<div class="modal {active}">
  <div class="modal-background"></div>

  <div class="column is-two-thirds modal-wide">
        <div class="modal-card {active}">
            <header class="modal-card-head">
            <p class="modal-card-title is-capitalized">{title}</p>
            <button class="delete" aria-label="close" onclick={() => {active = ""}}></button>
            </header>
            <section class="modal-card-body">
            <ContentGrid contents={folders}></ContentGrid>
            </section>
        </div>
    </div>
  
</div>

<style>
    .modal-wide {
        /* TODO: make responsive, full width for mobile */
        --bulma-modal-content-width: 60rem
    }
</style>
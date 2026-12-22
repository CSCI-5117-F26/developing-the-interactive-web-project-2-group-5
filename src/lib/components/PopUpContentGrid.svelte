<script>
	import ContentGrid from "./ContentGrid.svelte";

    let {active=$bindable(), title, folders} = $props()
</script>

<div class="modal {active} not-modal-on-mobile">
  <div class="modal-background"></div>

        <div class="modal-card">
            <header class="modal-card-head">
            <p class="modal-card-title is-capitalized">{title}</p>
            </header>
            <section class="modal-card-body">
            <ContentGrid contents={folders}></ContentGrid>
            </section>
            <footer class="modal-card-foot is-flex is-justify-content-flex-end"><button class="button is-primary" aria-label="close" onclick={() => {active = ""}}>Close</button></footer>
        </div>
</div>

<style>
 
</style>
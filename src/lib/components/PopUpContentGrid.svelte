<script>
	import ContentGrid from "./ContentGrid.svelte";

    let {active=$bindable(), title, folders} = $props()
</script>

<div class="modal {active} not-modal-on-mobile">
  <div class="modal-background"></div>

  <!-- <div class="column is-two-thirds modal-wide"> -->
        <div class="modal-card">
            <header class="modal-card-head">
            <p class="modal-card-title is-capitalized">{title}</p>
            <button class="delete" aria-label="close" onclick={() => {active = ""}}></button>
            </header>
            <section class="modal-card-body">
            <ContentGrid contents={folders}></ContentGrid>
            </section>
        </div>
    <!-- </div> -->
</div>

<style>
  .modal{
    z-index: 101;
  }

@media screen and (max-width: 768px) {
  .modal.not-modal-on-mobile .modal-card{
    width: 100%;
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    margin: 0;
    border-radius: 0;
  }

  .modal.not-modal-on-mobile .modal-card-head,
  .modal.not-modal-on-mobile .modal-card-foot {
    border-radius: 0;
    max-width: 100%;
  }
}
</style>
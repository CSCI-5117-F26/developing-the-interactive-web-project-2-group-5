<!--
@component
Delete button that deletes a folder with the id given in $props() and all folders inside that folder
-->
<script>
	import { goto, refreshAll } from "$app/navigation";

    let { folder, onDelete=()=>{}, active=$bindable(""), showTrigger=true, redirect=true } = $props()
    let objectId = $derived(folder._id.$oid)
    let objectType = $derived(folder.filetype)
    let otherRelationshipId = $derived(folder.other_relationship_id ?? null)

    //let active = $state("")

    async function deleteFolder() {
        const response = await fetch('/api/delete_folder', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ objectId: objectId, type: objectType, otherRelId: otherRelationshipId})
        });

        active = "";

        if (response.ok) {
            if (objectType !== 'text/richtext' && objectType !== "relationship"){
                if (redirect != false) {
                    await goto('/home');
                }
                await refreshAll();
            }
            else {
                onDelete();
                await refreshAll();
            }
        }
    }

    function openModal(){
        active = "is-active";
    }

    function closeModal(){
        active = "";
    }
</script>

{#if showTrigger}
    {#if objectType === 'folder' || objectType.startsWith('folder/')}
    <button class="button is-danger" onclick={openModal}>Delete Folder</button>
    {:else}
    <button class="button is-danger is-medium is-ghost" onclick={openModal} aria-label="delete">
    <span class="icon is-medium has-text-danger">
        <i class="fas fa-solid fa-trash"></i>
    </span>
</button>
    {/if}
{/if}


<div class="modal {active} not-modal-on-mobile">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head">
        {#if objectType === 'folder' || objectType.startsWith('folder/')}
        <p class="modal-card-title">Are you sure you want to delete this folder?</p>
        {:else}
        <p class="modal-card-title">Are you sure you want to delete this item?</p>
        {/if}  
      <!-- <button class="delete" aria-label="close" onclick={closeModal}></button> -->
    </header>
    <section class="modal-card-body">
        {#if objectType === 'folder' || objectType.startsWith('folder/')}
        <p>Deleting a folder will also delete <strong>all</strong> content contained within it.</p>
        {:else if objectType === 'relationship'}
        <p>Deleting a relationship will delete both sides of the relationship.</p>
        {:else}
        <p>You cannot recover items after they've been deleted.</p>
        {/if}
    </section>
    <footer class="modal-card-foot">
      <div class="buttons">
        <button class="button is-danger" onclick={deleteFolder}>Delete</button>
        <button class="button" onclick={closeModal}>Cancel</button>
      </div>
    </footer>
  </div>
</div>

<style>
    .modal {
        z-index: 101;
    }
@media screen and (max-width: 768px) {
  .modal.not-modal-on-mobile .modal-card,
  .modal.not-modal-on-mobile .modal-card-head,
  .modal.not-modal-on-mobile .modal-card-foot,
  .modal.not-modal-on-mobile .modal-card-body {
    width: 85%;
    /* max-height: 50%; */
    margin: 0 auto;
    display: block;

  }
}
</style>
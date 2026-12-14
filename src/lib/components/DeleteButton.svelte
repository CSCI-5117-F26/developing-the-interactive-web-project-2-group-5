<!--
@component
Delete button that deletes a folder with the id given in $props() and all folders inside that folder
-->
<script>
	import { goto } from "$app/navigation";

    let { folder } = $props()
    let objectId = $derived(folder._id.$oid)

    let active = $state("")

    async function deleteFolder() {
        const response = await fetch('/api/delete_folder', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ objectId: objectId })
        });

        active = "";

        if (response.ok) {
            goto('/home');
        }
    }

    function openModal(){
        active = "is-active";
    }

    function closeModal(){
        active = "";
    }
</script>

<div class="column is-full">
    <div class="level">
        <div class="level-left"></div>
        <div class="level-right">
            <div class="level-item">
                <button class="button is-danger" onclick={openModal}>Delete Folder</button>
            </div>
        </div>
    </div>
</div>


<div class="modal {active}">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head">
      <p class="modal-card-title">Are you sure you want to delete this folder?</p>
      <button class="delete" aria-label="close" onclick={closeModal}></button>
    </header>
    <section class="modal-card-body">
      <p>Deleting a folder will also delete <strong>all</strong> content contained within it.</p>
    </section>
    <footer class="modal-card-foot">
      <div class="buttons">
        <button class="button is-danger" onclick={deleteFolder}>Delete</button>
        <button class="button" onclick={closeModal}>Cancel</button>
      </div>
    </footer>
  </div>
</div>
<!-- 
 @component
Modal for creating different folder types

attach to addbutton
-->
<script>
    import { goto, refreshAll } from '$app/navigation';
    import { page } from '$app/state';
    import AutoComplete from 'simple-svelte-autocomplete';

    let { folders } = $props();
    const folderId = page.params.id;
    const currentFolder = folders.find((folder) => folder.id == folderId);
    let folderName = $state('');
    let folderType = $state('World');
    let selectedFolder = $state(currentFolder ?? null);
    let folderLocationText = $state(currentFolder?.label ?? ''); // auto grab location of current url
    let description = $state('');
    let submitError = $state('');

    $effect(() => {
      if (folderLocationText.trim() === '') {
        selectedFolder = null;
      }
    });

    function closeModal() {
      const url = new URL(page.url);
      url.searchParams.delete('modal');
      goto(`${url.pathname}${url.search}${url.hash}`);
    }

    async function submitForm(event) {
      event.preventDefault();
      submitError = '';

      const data = {
        name: folderName,
        folderType,
        parentId: selectedFolder?.id ?? '',
        description
      };
      const response = await fetch('/api/create_folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      });

      if (!response.ok) {
        const result = await response.json();
        submitError = result.message ?? 'Could not create folder';
        return;
      }

      await refreshAll();
      closeModal();
    }
</script>

<div class="modal is-active not-modal-on-mobile">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head">
      <p class="modal-card-title">Create Entry
        <span class="help has-text-grey">
          New entries are automatically created as "folders" that can hold other entries!
        </span>
      </p>
      <!-- <button class="delete" type="button" aria-label="close" onclick={closeModal}></button> -->
    </header>
    <section class="modal-card-body">
    <form
          id="create-folder-form"
          onsubmit={submitForm}>
          <div class="field">
            <label for="name" class="label">Name</label>
            <div class="control">
              <input
                class="input"
                maxlength="40"
                placeholder="Name"
                name="name"
                autocomplete="off"
                required
                bind:value={folderName}
              />
            </div>
          </div>
          <div class="field">
            <label for="folderType" class="label">Type</label>
            <div class="control">
              <div class="select">
                <select id="folderType" name="folderType" bind:value={folderType}>
                  <option>World</option>
                  <option>Story</option>
                  <option>Character</option>
                  <option>Item</option>
                  <option>Location</option>
                  <option>Custom</option>
                </select>
              </div>
            </div>
          </div>
          <div class="field">
            <label for="folderLocation" class="label">Folder Location</label>
            <div class="control">
              <!-- https://github.com/pstanoev/simple-svelte-autocomplete -->
              <AutoComplete
                items={ folders }
                labelFieldName="label" // filepath displayed as text for easy user search 
                valueFieldName="id" // actual value is the selected folder's id
                bind:selectedItem={selectedFolder}
                bind:text={folderLocationText}
                inputId="folderLocation"
                inputClassName="input"
                selectName="id"
                placeholder="Search a folder name"
                maxItemsToShowInList=3
              />
              <p class="help">If you leave this empty, the folder will by default go into unfiled.</p>
            </div>
          </div>

          <div class="field">
            <label for="description" class="label">Description</label>
            <div class="control">
              <textarea
                class="textarea"
                maxlength="200"
                rows=4
                placeholder="A short description"
                name="description"
                autocomplete="off"
                bind:value={description}
              ></textarea>
            </div>
          </div>
        </form>
    </section>
    <footer class="modal-card-foot">
      <div class="buttons">
        <button class="button is-primary " type="submit" form="create-folder-form">Create</button>
        <button class="button" type="button" onclick={closeModal}>Cancel</button>
          {#if submitError}
          <span class="help is-danger">{submitError}</span>
          {/if}
      </div>
    </footer>
  </div>
</div>

<style>
  .modal{
    z-index: 101;
  }

@media screen and (max-width: 768px) {
  .modal.not-modal-on-mobile .modal-card {
    width: 100%;
    height: 100%;
    max-height: 100%;
    margin: 0;
    border-radius: 0;
  }

  .modal.not-modal-on-mobile .modal-card-head,
  .modal.not-modal-on-mobile .modal-card-foot {
    border-radius: 0;
    display: block;
  }
}
</style>
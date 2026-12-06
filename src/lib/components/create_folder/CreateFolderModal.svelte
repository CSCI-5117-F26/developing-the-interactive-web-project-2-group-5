<!-- 
 @component
Modal for creating different folder types
(probably just used once in layout)
SelectAddFolder.svelte -> this modal
-->
<script>
import { enhance } from '$app/forms';
</script>

<div class="modal is-active">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head">
      <p class="modal-card-title">Create Folder</p>
      <button class="delete" aria-label="close"></button>
    </header>
    <section class="modal-card-body">
    <form
          method="POST"
          // TODO: not routed
          action="/api/create_folder?/create">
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
              />
            </div>
          </div>
          <div class="field">
            <label for="folderType" class="label">New Folder</label>
            <div class="control">
              <div class="select">
                <select id="folderType" name="folderType">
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
        </form>
    </section>
    <footer class="modal-card-foot">
      <div class="buttons">
        <button class="button is-success">Save changes</button>
        <button class="button">Cancel</button>
      </div>
    </footer>
  </div>
</div>
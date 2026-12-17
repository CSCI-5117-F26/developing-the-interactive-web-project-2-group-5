<!-- 
 @component
Modal for creating uploading files

attach to addbutton
-->
<script>
    import { goto, refreshAll } from '$app/navigation';
    import { page } from '$app/state';
    import AutoComplete from 'simple-svelte-autocomplete';
    import { uploadFile } from '#lib/upload.js'

    let { folders } = $props();
    let fileName = $state('');
    let selectedFileName = $state('');
    let selectedFolder = $state(null);
    let fileLocationText = $state('');
    let description = $state('');
    let submitError = $state('');
    let status = $state('');
    let selectedFile = $state(null);

    // URL.createObjectURL makes temp link to file in user's browser, so preview shows before anything is uploaded
    let previewUrl = $derived(
	    selectedFile?.type.startsWith('image/') ? URL.createObjectURL(selectedFile) : null
    );

    $effect(() => {
      if (fileLocationText.trim() === '') {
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

      if (!selectedFile) {
        submitError = 'Please choose a file.';
        return;
      }

      status = 'Uploading...';
      // I don't use enough try catches as I should man
      try {
        await uploadFile(selectedFile, {
          filename: fileName,
          description,
          folderId: selectedFolder?.id ?? null
        });
      } catch (err) {
        submitError = err.message;
        status = '';
        return;
      }

      // TODO: edit file upload functions such that they can be uploaded to any folder
      // Make form submission fetch and routing

      await refreshAll();
      closeModal();
    }

    let fileStatus = $state('');

    async function upload(e) {
      const file = e.currentTarget.files[0];
      if (!file) return;

      // ask server for upload link
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: JSON.stringify({ filename: file.name, contentType: file.type })
      });

      const {url} = await res.json();

      // Send the file straight to R2 using that link
      const put = await fetch(url, {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': file.type }
      });


      if (put.ok) {
          fileStatus = 'Uploaded ' + file.name;
      } else {
          fileStatus = 'upload failed! !  !!!';
      }
    }

    function filePreview(event) {
        selectedFileName = event.currentTarget.files[0].name;
        selectedFile = event.currentTarget.files[0] ?? null;
    }
</script>

<div class="modal is-active not-modal-on-mobile">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head">
      <p class="modal-card-title">Upload New File</p>
      <!-- <button class="delete" type="button" aria-label="close" onclick={closeModal}></button> -->
    </header>
    <section class="modal-card-body">
    <form
          id="create-file-form"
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
                bind:value={fileName}
              />
            </div>
          </div>
          <div class="field">
            <label for="fileUpload" class="label">File Upload</label>
            <div class="control">
                <!-- https://bulma.io/documentation/form/file/ -->
                <div class="file has-name is-fullwidth">
                <label class="file-label">
                    <input name="fileUpload" class="file-input" type="file"  
                    accept="audio/*,image/*,video/*,application/pdf,.pdf,text/*,.txt"  onchange={filePreview}  />
                    <span class="file-cta">
                    <span class="file-icon">
                        <i class="fas fa-upload"></i>
                    </span>
                    <span class="file-label"> Choose a file… </span>
                    </span>
                    <span class="file-name">{selectedFileName}</span>
                </label>
                </div>
                <!-- file preview -->
                {#if previewUrl}
	                <img src={previewUrl} alt="Preview" style="max-height: 200px; object-fit: contain;" />
                {/if}
                {#if status}<p>{status}</p>
                {/if}
            </div>
          </div>
          <div class="field">
            <label for="fileLocation" class="label">File Location</label>
            <div class="control">
              <!-- https://github.com/pstanoev/simple-svelte-autocomplete -->
              <AutoComplete
                items={ folders }
                labelFieldName="label" // filepath displayed as text for easy user search 
                valueFieldName="id" // actual value is the selected folder's id
                bind:selectedItem={selectedFolder}
                bind:text={fileLocationText}
                inputId="fileLocation"
                inputClassName="input"
                selectName="id"
                placeholder="Search a folder name"
                maxItemsToShowInList=3
              />
              <p class="help">If you leave this empty, the file will by default go into unfiled.</p>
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
        <button class="button is-primary" type="submit" form="create-file-form">Create File</button>
        <button class="button" type="button" onclick={closeModal}>Cancel</button>
          {#if submitError}
          <span class="help is-danger">{submitError}</span>
          {/if}
          <span class="help is-danger">Right now this isn't routed up</span>
      </div>
    </footer>
  </div>
</div>

<style>
  .modal{
    z-index: 101;
  }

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
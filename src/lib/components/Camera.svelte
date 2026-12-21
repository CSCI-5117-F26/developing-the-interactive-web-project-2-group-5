<script>
    import { goto, refreshAll } from '$app/navigation';
    import { page } from '$app/state';
    // swiped from kluver playground: 
    // https://github.com/CSCI-5117-F26/Kluver-lec17-playground-svelte/blob/main/src/routes/camera_test/%2Bpage.svelte
	import { onDestroy } from 'svelte';
    import AutoComplete from 'simple-svelte-autocomplete';

    import { uploadFile } from '#lib/upload.js';

    let video = $state();
    let stream = $state();
    let submitError = $state('');

    let { folders } = $props();
	const folderId = page.params.id;
	const currentFolder = folders.find((folder) => folder.id == folderId);

    let fileName = $state('');
    let selectedFolder = $state(currentFolder ?? null);
    let fileLocationText = $state(currentFolder?.label ?? ''); // auto grab location of current url
    let description = $state('');
    let status = $state('');

    let constraints = $state({
        video: {facingMode: "environment"}, 
        audio: false
    })
	
	// when stream is running attach it to the video
	$effect(()=>{
		if (stream && video) {
			// save the associated stream so I can tear it down properly
			let stream_used = $state.snapshot(stream)
			video.srcObject = stream_used;
			video.play();
		}
	})

	// tracking aspect ratio
	let width = $state(320);
	// compute height from data (set to undefined if we don't know)
	let height = $derived.by(()=>{
		if (video && video.videoHeight && video.videoWidth) {
			return video.videoHeight / (video.videoWidth/width);
		} else {
			return undefined
		}
	});
	

    async function start_camera() {
		try {
			stream = await navigator.mediaDevices.getUserMedia(constraints)
		} catch (err) {
			submitError = `An error occurred: ${err}`
		}
	}

	function stop_camera() {
		if (stream) {
			for (let track of stream.getTracks()) {
				track.stop()
			}
			stream = null;
		}
	}
	onDestroy(() => {
		stop_camera();
	})

	let videoDevice = $derived(stream?.getVideoTracks()[0])
	let captureDevice = $derived(videoDevice ? new ImageCapture(videoDevice) : null)

    let photo = $state()

    async function take_photo() {
		if (captureDevice) {
			const blob = await captureDevice.takePhoto()
			const url = URL.createObjectURL(blob)
			// photos.push({blob, url})
            photo = {blob, url}
            console.log("youoru", blob)
		}
	}

    $effect(() => {
      if (fileLocationText.trim() === '') {
        selectedFolder = null;
      }
    });

    function closeModal(){
      const url = new URL(page.url);
      url.searchParams.delete('modal');
      goto(`${url.pathname}${url.search}${url.hash}`);
    }

    async function savePic() {
      submitError = '';

      if (!photo) {
        submitError = 'Please take a photo before submitting.';
        return;
      }

      status = 'Uploading...';

      console.log("LKWJIRAP", fileName, description, selectedFolder?.id ?? null)
      console.log("IFJOIEUR", photo.blob)

      try {
        await uploadFile(photo.blob, {
          filename: fileName,
          description,
          folderId: selectedFolder?.id ?? null
        });
      } catch (err) {
        submitError = err.message;
        status = '';
        return;
      }

      await refreshAll();
      closeModal();
    }

    // https://developer.mozilla.org/en-US/docs/Web/API/Media_Capture_and_Streams_API/Constraints
    // https://code-literacy.medium.com/using-web-apis-to-create-a-camera-application-26fc0fc2b8c3
    // https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia#:~:text=the%20rear%20one%3A-,JS,-Copy
    async function flipCamera() {
        // set constraints
        if (constraints.video.facingMode == "user"){
            constraints.video.facingMode = "environment"
        }
        else {
            constraints.video.facingMode = "user"
        }

        // restart camera with new constraints
        stop_camera()
        await start_camera()
    }
</script>

<div class="modal is-active not-modal-on-mobile">
  <div class="modal-background"></div>
  <div class="modal-card">
        <header class="modal-card-head">
            <p class="modal-card-title">Camera
            </p>
        </header>
        <section class="modal-card-body">
            <div class="camera">
                {#if stream}
                    <div class="columns is-centered is-mobile">
                        <video bind:this={video} width={width} height={height}>Video stream not available.</video>
                    </div>
                    <div class="columns is-mobile m-1 is-vcentered is-centered">
                        <div class="column is-narrow">
                            <button onclick={stop_camera} class="button">Close Camera</button>
                        </div>
                        <div class="column is-narrow">
                            <button onclick={take_photo} class="button is-large is-rounded" aria-label="Take photo" title="Take photo">
                                <span class="icon"><i class="fas fa-solid fa-camera"></i></span>
                            </button>
                        </div>
                        <div class="column is-narrow">
                            <button onclick={flipCamera} class="button is-hidden-desktop">Flip Camera</button>

                            <!-- Button disabled on desktop -->
                            <button onclick={flipCamera} class="button is-hidden-touch" disabled >Flip Camera</button>
                        </div>
                    </div>
                {:else}
                    <button onclick={start_camera} class="button mb-2">Open Camera</button>
                {/if}
                <!-- {#each photos as photo}
                    <img src={photo.url}>
                {/each} -->
                {#if photo}
                <p class="label">Preview</p>
                <figure class="image">
                    <img alt="Camera preview" src={photo.url}>
                </figure>    
                {/if}
                
            </div>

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

        </section>
        <footer class="modal-card-foot">
        <div class="buttons">
            <button class="button is-primary" onclick={savePic}>Save Picture</button>
            <button class="button" type="button" onclick={closeModal}>Close</button>
            {#if submitError}
            <span class="help is-danger">{submitError}</span>
            {/if}
            {#if status}
            <div>
                <p>{status}</p>
            </div>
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
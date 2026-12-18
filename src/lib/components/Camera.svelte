<script>
    import { goto, refreshAll } from '$app/navigation';
    import { page } from '$app/state';
    // swiped from kluver playground, the difference being that instead of using a polyfill image-capture, we have a canvas
	import { onDestroy } from 'svelte';
	// import { toast } from 'svelte-sonner';

    let video = $state();
	let canvas = $state();
    let stream = $state();
    let submitError = $state('');
	
	// when stream is running attach it to the video
	$effect(()=>{
		if (stream && video) {
			video.srcObject = stream;
			video.play().catch((err) => {
				submitError = `Unable to play camera preview: ${err}`;
			});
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
			stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
		} catch (err) {
			submitError = `An error occurred: ${err}`
		}
	}

	function stop_camera() {
		if (stream) {
			for (let track of stream.getTracks()) {
				track.stop()
			}
			if (video) video.srcObject = null;
			stream = null;
		}
	}
	onDestroy(() => {
		stop_camera();
		for (let photo of photos) {
			URL.revokeObjectURL(photo.url);
		}
	})

	// a list of photos is kind of madness, but it's _fine_.

	let photos = $state([])
	async function take_photo() {
        // make a canvas to display stream in (here is the difference!!!)- G
        // maybe look at this? i haven't studied it much yet
        // https://developer.mozilla.org/en-US/docs/Web/API/Media_Capture_and_Streams_API/Taking_still_photos
        const context = canvas.getContext("2d");
        if (width && height) {
            canvas.width = width;
            canvas.height = height;
		    context.drawImage(video, 0, 0, width, height);

        // uh convert to jpeg and store into photos. nothing else much - G
		const blob = await new Promise((resolve) => {
                canvas.toBlob(resolve, 'image/jpeg');
            });

            if (blob) {
                const url = URL.createObjectURL(blob);
                photos.push({ blob, url });
            }
        }
	}

    function closeModal(){
      const url = new URL(page.url);
      url.searchParams.delete('modal');
      goto(`${url.pathname}${url.search}${url.hash}`);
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
                    <video bind:this={video} width={width} height={height}>Video stream not available.</video>
                    <button onclick={stop_camera}>Stop Capture</button>
                    <button onclick={take_photo}>Take photo</button>
                    <canvas bind:this={canvas} hidden></canvas>
                {:else}
                    <button onclick={start_camera}>Start Capture</button>
                {/if}
                {#each photos as photo}
                    <img src={photo.url}>
                {/each}
                
            </div>
        </section>
        <footer class="modal-card-foot">
        <div class="buttons">
            <button class="button is-primary " type="submit" form="create-picture-form">Save Picture</button>
            <button class="button" type="button" onclick={closeModal}>Close</button>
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
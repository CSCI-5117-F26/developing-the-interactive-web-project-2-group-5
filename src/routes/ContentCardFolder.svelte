<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	let { world } = $props();
</script>

<div class="card">
  <div class="card-content">
    <div class="media">
      <div class="media-left">
        <figure class="image is-48x48">
          <img
            src="https://bulma.io/assets/images/placeholders/96x96.png"
            alt="Placeholder"
          />
        </figure>
        </div>
        <div class="media-content">
            <p class="title is-4">{world.filename}</p>
            <button class="card-header-icon" aria-label="more options">
            <span class="icon">
                <i class="fas fa-angle-down" aria-hidden="true"></i>
            </span>
            </button>
            <!-- TODO: truncate descript -->
            <p class="subtitle is-6">{world.description}</p> 
        </div>
    </div>
  
    <div class="content">
      <!-- Some kind of nested directory situation? -->
       Hi, I am the directory that follows
    </div>
  </div>
</div>
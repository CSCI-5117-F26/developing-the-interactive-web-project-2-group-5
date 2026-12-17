<script>
    import { goto, refreshAll } from '$app/navigation';
    import { page } from '$app/state';

    let { parentId } = $props();
    
    let contentName = $state("");
    let submitError = $state("");

    function closeModal() {
      const url = new URL(page.url);
      url.searchParams.delete('modal');
      goto(`${url.pathname}${url.search}${url.hash}`);
    }

    async function submitForm(event) {
      event.preventDefault();
      submitError = '';

      const data = {
        name: contentName,
        parentId
      };
      const response = await fetch('/api/create_text_content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      });

      if (!response.ok) {
        const result = await response.json();
        submitError = result.message ?? 'Could not create text content';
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
      <p class="modal-card-title">Create Text Content</p>
      <button class="delete" aria-label="close" onclick={closeModal}></button>
    </header>
    <form id="text-content-form" onsubmit={submitForm}>
        <section class="modal-card-body">
        <label for="name" class="label">Name</label>
            <div class="control">
            <input
                class="input"
                maxlength="40"
                placeholder="Name"
                name="name"
                autocomplete="off"
                required
                bind:value={contentName}
            />
            </div>
        </section>
        <footer class="modal-card-foot">
            <div class="buttons">
                <button class="button is-success" type="submit">Create</button>
                <button class="button" onclick={closeModal}>Cancel</button>
            </div>
        </footer>
    </form>
  </div>
</div>

<style>
  .modal {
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
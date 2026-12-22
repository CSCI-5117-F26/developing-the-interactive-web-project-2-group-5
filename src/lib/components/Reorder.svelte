<script>
	import { refreshAll } from '$app/navigation';
	import { error } from '@sveltejs/kit';
	import { dragHandleZone, dragHandle } from 'svelte-dnd-action';

	let { items, active = $bindable('') } = $props();

	const flipDurationMs = 200;
	let subfolders = $state([]);

	$effect(() => {
		subfolders = [...items]
			.sort((a, b) => (a.order  - b.order))
			.map((folder) => ({
				...folder,
				id: folder._id.$oid
			}));
	});

	function getTitle(content){
		let title = content.filename;
		if (content.filetype === 'relationship'){
			title = content.subject_name + ' & ' + content.other_subject_name;
		}
		else if (content.filename === 'customs'){
			title = 'folders';
		}
		return title;
	}

	function handleSort(e) {
		subfolders = e.detail.items;
	}

	async function handleFinalize(e) {
    		subfolders = e.detail.items.map((item, order) => ({
			...item,
			order
		}));
		const req = subfolders.map(({ id, filename, order }) => ({ id, filename, order }));

		const response = await fetch(`/api/update_order`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				req
			})
		});

		if (!response.ok) {
			error(500, 'Failed to update order');
		}
	}

    async function closeModal(){
        active = "";
        await refreshAll();
    }
</script>

{#if active}
	<div class="modal {active}  not-modal-on-mobile">
		<div class="modal-background"></div>
		<div class="modal-card">
			<header class="modal-card-head">
				<p class="modal-card-title">Reorder</p>
			</header>
			<section class="modal-card-body">
				<div
					use:dragHandleZone={{ items: subfolders, flipDurationMs }}
					onconsider={handleSort}
					onfinalize={handleFinalize}
				>
					{#each subfolders as item (item.id)}
						<div class="box is-flex is-align-items-center p-2">
							<button class="button handle mr-1" type="button" use:dragHandle aria-label="drag-handle">
								<span class="icon"><i class="fa-solid fa-arrows-up-down"></i></span>
							</button>
							<span>{getTitle(item)}</span>
						</div>
					{/each}
				</div>
			</section>
			<footer class="modal-card-foot">
				<div class="buttons">
					<button class="button" type="button" onclick={closeModal}>Close</button>
				</div>
			</footer>
		</div>
	</div>
{/if}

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
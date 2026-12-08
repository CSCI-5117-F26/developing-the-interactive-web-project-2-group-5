<!-- https://github.com/Hemapoojitha-ch/HARMless-Tiptap-demo/blob/main/src/lib/Tiptap.svelte -->
<!-- https://tiptap.dev/docs -->

<script>
  import { onMount, onDestroy } from 'svelte'
  import { Editor, generateHTML  } from '@tiptap/core'
  import { StarterKit } from '@tiptap/starter-kit'
  import { ListItem, TaskItem, TaskList } from '@tiptap/extension-list'
  import { TextStyle } from '@tiptap/extension-text-style'
  import TextAlign from '@tiptap/extension-text-align'

  let element = $state()
  let editorState = $state({editor: null})

  let isEditing = $state(false);
  let savedHTML = $state();

  let { item } = $props()

  const extensions = [
        StarterKit,
        TaskItem.configure({ nested: true }), 
        TaskList,
        TextStyle.configure({ types: [ListItem.name] }),
        TextAlign
      ]

  onMount(() => {
    savedHTML = generateHTML(item.text_JSON, extensions)

    editorState.editor = new Editor({
      element: element,
      extensions: extensions,
      content: savedHTML,
      onTransaction: ({ editor }) => {
        // Update the state signal to force a re-render
        editorState = { editor }
      },
    })
  })
  onDestroy(() => {
    editorState.editor?.destroy()
  })

  async function save() {
    if (!editorState.editor) return;
    const json = editorState.editor.getJSON();

    const itemID = item._id.$oid

    const response = await fetch(`/api/update_folder`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({id: itemID, data: {text_JSON: json}})
        })

        if (!response.ok){
            error(500, "Failed to update text")
        }

    savedHTML = generateHTML(json, extensions);
    isEditing = false;
  }

</script>

{#if isEditing}
    <button onclick={save}>Save</button>
    <button onclick={() => {isEditing = false}}>Cancel</button>
{:else}
    <button onclick={() => {isEditing = true}}>Edit</button>
    <article class="tiptap content">{@html savedHTML}</article>
        
{/if}

<div style="position: relative" class="app" hidden={!isEditing}>
  {#if editorState.editor}
    <div class="fixed-menu">
      <button 
        onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 1 }).run()}
        class:active={editorState.editor.isActive('heading', { level: 1 })}
      >
        H1
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 2 }).run()}
        class:active={editorState.editor.isActive('heading', { level: 2 })}
      >
        H2
      </button>

      <button 
        onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 3 }).run()}
        class:active={editorState.editor.isActive('heading', { level: 3 })}
      >
        H3
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 4 }).run()}
        class:active={editorState.editor.isActive('heading', { level: 4 })}
      >
        H4
      </button>

      <button onclick={() => editorState.editor?.chain().focus().setParagraph().run()} class:active={editorState.editor.isActive('paragraph')}>
        P
      </button>

      <button
        onclick={() => console.log && editorState.editor?.chain().focus().toggleBold().run()}
        disabled={!editorState.editor.can().chain().focus().toggleBold().run()}
        class={editorState.editor.isActive("bold") ? "active" : ""}
      >
        Bold
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleItalic().run()}
        disabled={!editorState.editor.can().chain().focus().toggleItalic().run()}
        class={editorState.editor.isActive("italic") ? "active" : ""}
      >
        Italic
      </button>
      
      <button
        onclick={() => editorState.editor?.chain().focus().toggleUnderline().run()}
        disabled={!editorState.editor.can().chain().focus().toggleUnderline().run()}
        class={editorState.editor.isActive("underline") ? "active" : ""}
      >
        Underline
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleStrike().run()}
        disabled={!editorState.editor.can().chain().focus().toggleStrike().run()}
        class={editorState.editor.isActive("strike") ? "active" : ""}
      >
        Strike
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleBulletList().run()}
        class={editorState.editor.isActive("bulletList") ? "active" : ""}
      >
        Bullet list
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleOrderedList().run()}
        class={editorState.editor.isActive("orderedList") ? "active" : ""}
      >
        Ordered list
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleTaskList().run()}
        class={editorState.editor.isActive("taskList") ? "active" : ""}
      >
        Task list
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().toggleBlockquote().run()}
        class={editorState.editor.isActive("blockquote") ? "active" : ""}
      >
        Blockquote
      </button>

      <button onclick={() => editorState.editor?.chain().focus().setHorizontalRule().run()}>
        Horizontal rule
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().undo().run()}
        disabled={!editorState.editor.can().chain().focus().undo().run()}
      >
        Undo
      </button>
      
      <button
        onclick={() => editorState.editor?.chain().focus().redo().run()}
        disabled={!editorState.editor.can().chain().focus().redo().run()}
      >
        Redo
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().setTextAlign('left').run()}
        class={editorState.editor.isActive({ textAlign: 'left' }) ? "active" : ""}
      >
        Left
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().setTextAlign('center').run()}
        class={editorState.editor.isActive({ textAlign: 'center' }) ? "active" : ""}
      >
        Center
      </button>

      <button
        onclick={() => editorState.editor?.chain().focus().setTextAlign('right').run()}
        class={editorState.editor.isActive({ textAlign: 'right' }) ? "active" : ""}
      >
        Right
      </button>
      
    </div>
  {/if}

  <div class="content" bind:this={element}></div>
</div>

<style>
  button.active {
    background: black;
    color: white;
  }

  button,
input,
select,
textarea {
  background: var(--gray-2);
  border-radius: 0.5rem;
  border: none;
  color: var(--black);
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.15;
  margin: none;
  padding: 0.375rem 0.625rem;
  transition: all 0.2s cubic-bezier(0.65, 0.05, 0.36, 1);

  &:hover {
    background-color: var(--gray-3);
    color: var(--black-contrast);
  }

  &[disabled] {
    background: var(--gray-1);
    color: var(--gray-4);
  }

  &:checked {
    accent-color: var(--purple);
  }

  &.primary {
    background: var(--black);
    color: var(--white);

    &:hover {
      background-color: var(--black-contrast);
    }

    &[disabled] {
      background: var(--gray-1);
      color: var(--gray-4);
    }
  }

  &.is-active {
    background: var(--purple);
    color: var(--white);

    &:hover {
      background-color: var(--purple-contrast);
      color: var(--white);
    }
  }
}
</style>

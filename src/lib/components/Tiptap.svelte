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

  let textStyleActive = $state("");

  let { item } = $props()

  const extensions = [
        StarterKit,
        TaskItem.configure({ nested: true }), 
        TaskList,
        TextStyle.configure({ types: [ListItem.name] }),
        TextAlign.configure({
          types: ['heading', 'paragraph'],
        })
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

<div class="mb-5">
  {#if isEditing}
      <button class="button" onclick={save}>Save</button>
      <button class="button" onclick={() => {isEditing = false}}>Cancel</button>
  {:else}
      <button class="button" onclick={() => {isEditing = true}}>Edit</button>
      <article class="tiptap content">{@html savedHTML}</article>
          
  {/if}
</div>

<div style="position: relative" class="app" hidden={!isEditing}>
  {#if editorState.editor}
    <!-- desktop editor bar -->
    <div class="fixed-menu columns is-mobile is-hidden-mobile">

      <button
        class="button is-text"
        title="Undo"
        onclick={() => editorState.editor?.chain().focus().undo().run()}
        disabled={!editorState.editor.can().chain().focus().undo().run()}
        aria-label="undo"
      >
        <span class="icon"><i class="fas fa-solid fa-arrow-rotate-left"></i></span>
      </button>
      
      <button
        class="button is-text"
        title="Redo"
        onclick={() => editorState.editor?.chain().focus().redo().run()}
        disabled={!editorState.editor.can().chain().focus().redo().run()}
        aria-label="redo"
      >
        <span class="icon"><i class="fas fa-solid fa-arrow-rotate-right"></i></span>
      </button>

        <button 
          class="button is-text"
          title="Heading 1"
          onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 1 }).run()}
          class:active="{editorState.editor.isActive('heading', { level: 1 })}"
        >
          H1
        </button>

        <button
          class="button is-text"
          title="Heading 2"
          onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 2 }).run()}
          class:active="{editorState.editor.isActive('heading', { level: 2 })}"
        >
          H2
        </button>

        <button 
          class="button is-text"
          title="Heading 3"
          onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 3 }).run()}
          class:active="{editorState.editor.isActive('heading', { level: 3 })}"
        >
          H3
        </button>

        <button
          class="button is-text"
          title="Heading 4"
          onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 4 }).run()}
          class:active="{editorState.editor.isActive('heading', { level: 4 })}"
        >
          H4
        </button>

        <button class="button is-text" title="Paragraph" onclick={() => editorState.editor?.chain().focus().setParagraph().run()} class:active={editorState.editor.isActive('paragraph')}>
          P
        </button>

      <button
        title="Bold"
        onclick={() => console.log && editorState.editor?.chain().focus().toggleBold().run()}
        disabled={!editorState.editor.can().chain().focus().toggleBold().run()}
        class="{editorState.editor.isActive("bold") ? "active" : ""} button is-text"
        aria-label="bold"
      >
        <span class="icon"><i class="fas fa-solid fa-bold"></i></span>
      </button>

      <button
        title="Italic"
        onclick={() => editorState.editor?.chain().focus().toggleItalic().run()}
        disabled={!editorState.editor.can().chain().focus().toggleItalic().run()}
        class="{editorState.editor.isActive("italic") ? "active" : ""} button is-text"
        aria-label="italic"
      >
        <span class="icon"><i class="fas fa-solid fa-italic"></i></span>
      </button>
      
      <button
        title="Underline"
        onclick={() => editorState.editor?.chain().focus().toggleUnderline().run()}
        disabled={!editorState.editor.can().chain().focus().toggleUnderline().run()}
        class="{editorState.editor.isActive("underline") ? "active" : ""} button is-text"
        aria-label="underline"
      >
        <span class="icon"><i class="fas fa-solid fa-underline"></i></span>
      </button>

      <button 
        title="Strikethrough"
        onclick={() => editorState.editor?.chain().focus().toggleStrike().run()}
        disabled={!editorState.editor.can().chain().focus().toggleStrike().run()}
        class="{editorState.editor.isActive("strike") ? "active" : ""} button is-text"
        aria-label="strike-through"
      >
        <span class="icon"><i class="fa-solid fa-strikethrough"></i></span>
      </button>


      <button 
        title="Bulleted List"
        onclick={() => editorState.editor?.chain().focus().toggleBulletList().run()}
        class="{editorState.editor.isActive("bulletList") ? "active" : ""} button is-text"
        aria-label="bulleted list"
      >
        <span class="icon"><i class="fas fa-solid fa-list-ul"></i></span>
      </button>

      <button
        title="Ordered List"
        onclick={() => editorState.editor?.chain().focus().toggleOrderedList().run()}
        class="{editorState.editor.isActive("orderedList") ? "active" : ""} button is-text"
        aria-label="ordered list"
      >
        <span class="icon"><i class="fas fa-solid fa-list-ol"></i></span>
      </button>

      <!-- TODO: make it not look weird, if successful add to the mobile bar -->
      <!-- <button
        title="Task List"
        onclick={() => editorState.editor?.chain().focus().toggleTaskList().run()}
        class="{editorState.editor.isActive("taskList") ? "active" : ""} button is-text"
        aria-label="task list"
      >
        <span class="icon"><i class="fas fa-solid fa-list-check"></i></span>
      </button> -->

      <button
        title="Blockquote"
        onclick={() => editorState.editor?.chain().focus().toggleBlockquote().run()}
        class="{editorState.editor.isActive("blockquote") ? "active" : ""} button is-text"
      >
        Blockquote
      </button>

      <button class="button is-text" title="Horizontal Rule" onclick={() => editorState.editor?.chain().focus().setHorizontalRule().run()}>
        Horizontal rule
      </button>

      <button
        title="Align Left"
        onclick={() => editorState.editor?.chain().focus().setTextAlign('left').run()}
        class="{editorState.editor.isActive({ textAlign: 'left' }) ? "active" : ""} button is-text"
        aria-label="align left"
      >
        <span class="icon"><i class="fas fa-solid fa-align-left"></i></span>
      </button>

      <button
        title="Align Center"
        onclick={() => editorState.editor?.chain().focus().setTextAlign('center').run()}
        class="{editorState.editor.isActive({ textAlign: 'center' }) ? "active" : ""} button is-text"
        aria-label="align center"
      >
        <span class="icon"><i class="fas fa-solid fa-align-center"></i></span>
      </button>

      <button
        title="Align right"
        onclick={() => editorState.editor?.chain().focus().setTextAlign('right').run()}
        class="{editorState.editor.isActive({ textAlign: 'right' }) ? "active" : ""} button is-text"
        aria-label="align right"
      >
        <span class="icon"><i class="fas fa-solid fa-align-right"></i></span>
      </button>
      
    </div>





    
    <div class="columns is-mobile sticky is-vcentered is-1 is-hidden-tablet" style="width: 90%;">
      <div class="column" style="width: 80%;">
          <!-- mobile editor bar -->
          <div class="fixed-menu columns is-mobile scroll">

            <button
              class="button is-text"
              title="Undo"
              onclick={() => editorState.editor?.chain().focus().undo().run()}
              disabled={!editorState.editor.can().chain().focus().undo().run()}
              aria-label="undo"
            >
              <span class="icon"><i class="fas fa-solid fa-arrow-rotate-left"></i></span>
            </button>
            
            <button
              class="button is-text"
              title="Redo"
              onclick={() => editorState.editor?.chain().focus().redo().run()}
              disabled={!editorState.editor.can().chain().focus().redo().run()}
              aria-label="redo"
            >
              <span class="icon"><i class="fas fa-solid fa-arrow-rotate-right"></i></span>
            </button>

            <button
              title="Bold"
              onclick={() => console.log && editorState.editor?.chain().focus().toggleBold().run()}
              disabled={!editorState.editor.can().chain().focus().toggleBold().run()}
              class="{editorState.editor.isActive("bold") ? "active" : ""} button is-text"
              aria-label="bold"
            >
              <span class="icon"><i class="fas fa-solid fa-bold"></i></span>
            </button>

            <button
              title="Italic"
              onclick={() => editorState.editor?.chain().focus().toggleItalic().run()}
              disabled={!editorState.editor.can().chain().focus().toggleItalic().run()}
              class="{editorState.editor.isActive("italic") ? "active" : ""} button is-text"
              aria-label="italic"
            >
              <span class="icon"><i class="fas fa-solid fa-italic"></i></span>
            </button>
            
            <button
              title="Underline"
              onclick={() => editorState.editor?.chain().focus().toggleUnderline().run()}
              disabled={!editorState.editor.can().chain().focus().toggleUnderline().run()}
              class="{editorState.editor.isActive("underline") ? "active" : ""} button is-text"
              aria-label="underline"
            >
              <span class="icon"><i class="fas fa-solid fa-underline"></i></span>
            </button>

            <button 
              title="Strikethrough"
              onclick={() => editorState.editor?.chain().focus().toggleStrike().run()}
              disabled={!editorState.editor.can().chain().focus().toggleStrike().run()}
              class="{editorState.editor.isActive("strike") ? "active" : ""} button is-text"
              aria-label="strike-through"
            >
              <span class="icon"><i class="fa-solid fa-strikethrough"></i></span>
            </button>


            <button 
              title="Bulleted List"
              onclick={() => editorState.editor?.chain().focus().toggleBulletList().run()}
              class="{editorState.editor.isActive("bulletList") ? "active" : ""} button is-text"
              aria-label="bulleted list"
            >
              <span class="icon"><i class="fas fa-solid fa-list-ul"></i></span>
            </button>

            <button
              title="Ordered List"
              onclick={() => editorState.editor?.chain().focus().toggleOrderedList().run()}
              class="{editorState.editor.isActive("orderedList") ? "active" : ""} button is-text"
              aria-label="ordered list"
            >
              <span class="icon"><i class="fas fa-solid fa-list-ol"></i></span>
            </button>

            <button
              title="Align Left"
              onclick={() => editorState.editor?.chain().focus().setTextAlign('left').run()}
              class="{editorState.editor.isActive({ textAlign: 'left' }) ? "active" : ""} button is-text"
              aria-label="align left"
            >
              <span class="icon"><i class="fas fa-solid fa-align-left"></i></span>
            </button>

            <button
              title="Align Center"
              onclick={() => editorState.editor?.chain().focus().setTextAlign('center').run()}
              class="{editorState.editor.isActive({ textAlign: 'center' }) ? "active" : ""} button is-text"
              aria-label="align center"
            >
              <span class="icon"><i class="fas fa-solid fa-align-center"></i></span>
            </button>

            <button
              title="Align right"
              onclick={() => editorState.editor?.chain().focus().setTextAlign('right').run()}
              class="{editorState.editor.isActive({ textAlign: 'right' }) ? "active" : ""} button is-text"
              aria-label="align right"
            >
              <span class="icon"><i class="fas fa-solid fa-align-right"></i></span>
            </button>

          </div>
      </div>

      <div class="column is-one-fifth">
          <!-- https://bulma.io/documentation/components/dropdown/ -->
            <div style:display = inline>
              <div class="dropdown is-right {textStyleActive}">
              <div class="dropdown-trigger">
                <button class="button" aria-haspopup="true" aria-controls="dropdown-menu" onclick={() => {
                  if (textStyleActive == ""){
                    textStyleActive = "is-active"
                  }
                  else {textStyleActive = ""}
                }}>
                  <span>More</span>
                  <span class="icon is-small">
                    <i class="fas fa-angle-down" aria-hidden="true"></i>
                  </span>
                </button>
              </div>
              <div class="dropdown-menu" id="dropdown-menu" role="menu" style="z-index: 2;">
                <div class="dropdown-content">
                  <div class="dropdown-item">
                    <button
                      class="button is-text"
                      title="Heading 1"
                      onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 1 }).run()}
                      class:active={editorState.editor.isActive('heading', { level: 1 })}
                    >
                      H1
                    </button>
                  </div>
                  <div class="dropdown-item">
                    <button
                      class="button is-text"
                      title="Heading 2"
                      onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 2 }).run()}
                      class:active={editorState.editor.isActive('heading', { level: 2 })}
                    >
                      H2
                    </button>
                  </div>
                  <div class="dropdown-item">
                    <button
                      class="button is-text"
                      title="Heading 3"
                      onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 3 }).run()}
                      class:active={editorState.editor.isActive('heading', { level: 3 })}
                    >
                      H3
                    </button>
                  </div>
                  <div class="dropdown-item">
                    <button
                      class="button is-text"
                      title="Heading 4"
                      onclick={() => editorState.editor?.chain().focus().toggleHeading({ level: 4 }).run()}
                      class:active={editorState.editor.isActive('heading', { level: 4 })}
                    >
                      H4
                    </button>
                  </div>
                  <div class="dropdown-item">
                    <button  class="button is-text" title="Paragraph" onclick={() => editorState.editor?.chain().focus().setParagraph().run()} class:active={editorState.editor.isActive('paragraph')}>
                      P
                    </button>
                  </div>

                  <div class="dropdown-divider"></div>

                  <div class="dropdown-item">
                    <button
                      title="Blockquote"
                      onclick={() => editorState.editor?.chain().focus().toggleBlockquote().run()}
                      class="{editorState.editor.isActive("blockquote") ? "active" : ""} button is-text"
                    >
                      Blockquote
                    </button>
                  </div>

                  <div class="dropdown-item">
                    <button class="button is-text" title="Horizontal Rule" onclick={() => editorState.editor?.chain().focus().setHorizontalRule().run()}>
                      Horizontal rule
                    </button>
                  </div>
                </div>
              </div>
            </div>
            </div>
      </div>
    </div>


    
  {/if}

  <div class="content" bind:this={element}></div>
</div>

<style>
  button.active {
    background: black;
    color: white;
  }

  .scroll {
    overflow-x: scroll;
  }

  .button {
    --bulma-button-text-decoration: none;
  }

  .sticky {
    position: sticky;
    top: 0;
    background-color: white;
    z-index: 1;
  }


  /* button,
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
} */
</style>
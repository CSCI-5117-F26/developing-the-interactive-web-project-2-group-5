<script>
    import AutoComplete from 'simple-svelte-autocomplete';
    
    let {
        relationshipName=$bindable(), 
        selectedFolder1=$bindable(),
        folderLocationText1=$bindable(),
        selectedFolder2=$bindable(),
        folderLocationText2=$bindable(),
        description1=$bindable(),
        description2=$bindable(),
        folders} = $props()

    let hasSharedDesc = $state(false)

    function setSharedDescription() {
        description2 = description1;
    }
</script>

<span class="help has-text-grey mt-3">
    Relationships are special entries that represent a link between two folders!
</span>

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
    bind:value={relationshipName}
    />
</div>
</div>


<div class="field">
<label for="subject1" class="label">Subject 1</label>
<div class="control">
    <!-- https://github.com/pstanoev/simple-svelte-autocomplete -->
    <AutoComplete
    items={ folders }
    hideArrow="true"
    labelFieldName="label" // filepath displayed as text for easy user search 
    valueFieldName="id" // actual value is the selected folder's id
    bind:selectedItem={selectedFolder1}
    bind:text={folderLocationText1}
    inputId="subject1"
    inputClassName="input"
    selectName="id"
    placeholder="Search a folder name"
    maxItemsToShowInList=3
    required
    />
</div>
</div>

<div class="field">
<label for="subject2" class="label">Subject 2</label>
<div class="control">
    <!-- https://github.com/pstanoev/simple-svelte-autocomplete -->
    <AutoComplete
    items={ folders }
    hideArrow="true"
    labelFieldName="label" // filepath displayed as text for easy user search 
    valueFieldName="id" // actual value is the selected folder's id
    bind:selectedItem={selectedFolder2}
    bind:text={folderLocationText2}
    inputId="subject2"
    inputClassName="input"
    selectName="id"
    placeholder="Search a folder name"
    maxItemsToShowInList=3
    required
    />
</div>
</div>

<div class="field">
<label for="sharedDesc" class="label">Shared Description</label>
<div class="control">
    <input type="checkbox" name="sharedDesc" class="checkbox" bind:checked={hasSharedDesc}>
</div>
</div>

{#if hasSharedDesc}
    <div class="field">
    <label for="description" class="label">Relationship Between Subject 1 and Subject 2</label>
    <div class="control">
        <textarea
        class="textarea"
        maxlength="200"
        rows=4
        placeholder="A short description"
        name="description"
        autocomplete="off"
        bind:value={description1}
        oninput={setSharedDescription}
        ></textarea>
    </div>
    </div>
{:else}
    <div class="field">
    <label for="description" class="label">Subject 1's relationship to Subject 2</label>
    <div class="control">
        <textarea
        class="textarea"
        maxlength="200"
        rows=4
        placeholder="A short description"
        name="description"
        autocomplete="off"
        bind:value={description1}
        ></textarea>
    </div>
    </div>

    <div class="field">
    <label for="description" class="label">Subject 2's relationship to Subject 1</label>
    <div class="control">
        <textarea
        class="textarea"
        maxlength="200"
        rows=4
        placeholder="A short description"
        name="description"
        autocomplete="off"
        bind:value={description2}
        ></textarea>
    </div>
    </div>
{/if}


<script>
    import AutoComplete from 'simple-svelte-autocomplete';
    
    let {
        folderName=$bindable(), 
        selectedFolder=$bindable(),
        folderLocationText=$bindable(),
        description=$bindable(),
        folders} = $props()
</script>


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
    bind:value={folderName}
    />
</div>
</div>

<div class="field">
<label for="folderLocation" class="label">Folder Location</label>
<div class="control">
    <!-- https://github.com/pstanoev/simple-svelte-autocomplete -->
    <AutoComplete
    items={ folders }
    hideArrow="true"
    labelFieldName="label" // filepath displayed as text for easy user search 
    valueFieldName="id" // actual value is the selected folder's id
    bind:selectedItem={selectedFolder}
    bind:text={folderLocationText}
    inputId="folderLocation"
    inputClassName="input"
    selectName="id"
    placeholder="Search a folder name"
    maxItemsToShowInList=3
    />
    <p class="help">If you leave this empty, the folder will by default go into unfiled.</p>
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
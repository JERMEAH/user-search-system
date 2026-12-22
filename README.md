# User Search System

Search a sample directory by name, email, city, phone number, or company. The matching cards and result count update as you type.

[Open the GitHub Pages demo](https://jermeah.github.io/user-search-system/)

## Try it

1. Search for `south` to find users in South Elvis and South Christy.
2. Try `SOUTH` to see the same results. Search ignores capitalization and surrounding spaces.
3. Select **Reset** to restore the full directory and return to the search field.

If the directory fails to load, check your connection and select **Retry**.

## Run locally

Download the repository or clone it with Git.

```bash
git clone https://github.com/JERMEAH/user-search-system.git
cd user-search-system
```

Open `index.html` in a browser with an internet connection. No package installation, API key, or build step is required.

## How it works

- [index.html](index.html) defines the search field, controls, status message, and results container.
- [style.css](style.css) lays out the cards in a responsive grid.
- [script.js](script.js) uses the Fetch API and async/await to load sample records from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users). It stores the records in memory and filters them locally with `filter()` and `includes()`, so typing does not send additional requests.

## Quick checks

| Action | Expected result |
| --- | --- |
| Enter `770-736` | Leanne Graham appears |
| Enter `Deckow` | Ervin Howell appears |
| Enter `xyz123` | The page displays “No user found” |
| Click Reset | All loaded cards return |
| Reload offline, reconnect, then click Retry | The directory loads again |

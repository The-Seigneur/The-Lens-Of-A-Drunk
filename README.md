# The Lens of a Drunk

A medieval-inspired writing archive built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and can hold around 100 writings (and more).

## Files
- `index.html` — the homepage and reading overlay
- `styles.css` — medieval tavern / parchment visual design
- `script.js` — scroll rendering, search, filters and reader
- `writings.json` — the writing catalogue; your first piece is already included

## Preview locally
Because the site loads `writings.json` with `fetch`, run it through a small local web server rather than opening `index.html` directly.
- In VS Code, install/use Live Server and click **Go Live**; or
- Run `python3 -m http.server 8000` in this folder, then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example, `lens-of-a-drunk`).
2. Upload all four files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. GitHub will provide your public website address after deployment.

## Add a new writing
Open `writings.json` and add another object to the array. Give it a unique `id`, title, subtitle, category, optional date and reading time, and a `content` array. Each item in `content` becomes a paragraph.

Example:
```json
{
  "id": 2,
  "title": "The Second Manuscript",
  "subtitle": "A thought from the late hours",
  "category": "Reflections",
  "date": "12 January 2027",
  "readingTime": "3 min read",
  "content": [
    "Your first paragraph goes here.",
    "Your second paragraph goes here."
  ]
}
```

Use one of these category labels to make the built-in filters work: `Satire`, `Reflections`, `Observations`, or `Tales`. You can add more categories by adding another filter button in `index.html`.

**Important:** Keep valid JSON syntax: put commas between objects and do not leave a comma after the final object. The website automatically displays new entries; you do not need to edit `index.html` for each new writing.

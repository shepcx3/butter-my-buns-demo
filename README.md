# Butter My Buns Bakery & Cafe — website demo concept

A one-page website concept for **Butter My Buns Bakery & Cafe**, 166 Richmond Blvd, Unit B, Napanee, ON. It was made as a sales pitch: this is **not** the bakery's official website.

The page is plain HTML, CSS and a little vanilla JavaScript, with no build step, so GitHub Pages serves it as it is. It is kept out of search engines (`noindex` meta tag and a `robots.txt` that blocks everything).

## Files

- `index.html`: the whole page, plus SEO, Open Graph and JSON-LD `Bakery` schema
- `styles.css`: styles, mobile first
- `script.js`: mobile nav, today's-hours highlight, scroll fade-ins, demo form messages
- `images/`: favicon; put the bakery's own photos here

## Going live: what to swap in

1. **Photos.** Every `<img>` is a hotlinked Unsplash stock photo marked `<!-- Replace with the bakery's own photo -->`. Save the bakery's photos in `images/` and change each `src` (and its `alt`). Update `og:image` and the JSON-LD `image` too.
2. **Hours.** Search for `Hours to be confirmed by owner`; hours appear in the Visit table, the footer and the JSON-LD.
3. **Prices and menu.** Search for `TODO: owner to confirm` and replace "Prices coming soon".
4. **Reviews.** The three review cards summarise what Google reviewers say. Replace them with short verbatim quotes (with the bakery's OK).
5. **Forms.** Both forms are demo-only and send nothing. To make them real:
   - **Formspree:** add `action="https://formspree.io/f/YOUR_ID" method="POST"` to the `<form>` and remove the matching `demoForm(...)` line in `script.js`.
   - **Netlify Forms:** host on Netlify, add `data-netlify="true"` and a `name` to the `<form>`, and remove the `demoForm(...)` line.
6. **Launch.** Remove the `noindex` meta tag, the demo ribbon and the demo credit, and change `robots.txt` to allow crawling.

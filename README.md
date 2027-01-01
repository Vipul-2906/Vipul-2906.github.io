# Vipul Kumar’s portfolio

A responsive portfolio for Vipul Kumar, a student seeking software engineering and DevOps opportunities. The Projects section highlights selected work and lets visitors browse the public project catalog by category.

## Preview

Run `node preview.mjs` and open `http://127.0.0.1:4173`. You can pass a different port as the first argument. No package installation is needed. Run `npm run check` to check JavaScript syntax.

For static hosting, publish `index.html` with the `src` and `assets` directories. Project descriptions, technology tags, and links live in `src/projects.js`. Email, phone, LinkedIn, and GitHub links are in the contact section of `index.html`.

When publishing catalog changes, update the `v` query parameter on the `main.js` URL in `index.html` and the `projects.js` import in `src/main.js` to the same new value. GitHub Pages caches these JavaScript files.

## Artwork

The hero sculpture was created with the built-in image generation tool. The prompt requested a single centered, angular torus-knot sculpture with three interwoven rectangular-oval bends, ribbed dark titanium, polished inner faces, violet and lavender studio lighting, and a transparent background. The page layers it over an interactive WebGL shader.

The SOPM cover uses the public console screenshot from the project. The other project covers illustrate their workflows with HTML and CSS.

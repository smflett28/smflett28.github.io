# Design portfolio

A plain HTML and CSS portfolio for GitHub Pages. There's no build step: edit a file, push it, and the site updates.

```
index.html            home page: the project grid (no welcome page)
about.html            about page
projects/project-NN.html   one page per project
css/style.css         all styling; change colors and fonts in :root at the top
images/               one folder per project, plus about.jpg
.nojekyll             tells GitHub Pages to serve files as they are
```

## Make it yours

1. Your name, email (`smflett@ksu.edu`) and GitHub username are already filled in.
2. Rewrite the about text in `about.html` in your own voice, at least 80 words.
3. For each project:
   - Export images as JPG or WebP, about 2000px wide at most and under roughly 500 KB each.
   - Put them in `images/project-NN/` and update the `src` paths. Delete the placeholder `.svg` files.
   - Fill in the title, description and facts in `projects/project-NN.html`.
   - Update the matching tile in `index.html`.
   - Write real `alt` text that describes each image.
4. To add or remove projects, copy or delete a tile in `index.html` and a page in `projects/`, then fix the Previous and Next links.
5. To change the typefaces, swap the Google Fonts `<link>` in each page's `<head>` and update `--font-sans` and `--font-serif` in `css/style.css`.

## Publish on GitHub Pages

1. Create a **public** repo named exactly `smflett28.github.io`.
2. Push these files to the root of the `main` branch:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/smflett28/smflett28.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set Source to **Deploy from a branch**, and choose `main` / `(root)`.
4. After a minute or two, the site is live at `https://smflett28.github.io`.

## Social links

Only link accounts curated for your design work, such as Behance or a design-only Instagram. There's a commented-out example in `about.html`.

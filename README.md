# Vartex Engineering — Static Website

Upload the entire contents of this folder to the root of your web hosting for vartexengg.com.

## Files
- index.html — Home
- about.html, services.html, approach.html, team.html, projects.html, blog.html, contact.html
- blog/*.html — Individual blog posts
- styles.css — Site-wide stylesheet
- assets/ — Images
- robots.txt, sitemap.xml — SEO

## How to upload
1. Open your hosting control panel (cPanel File Manager, FTP client like FileZilla, or a web dashboard).
2. Navigate to the `public_html` (or equivalent web root) folder for vartexengg.com.
3. Upload EVERY file and folder from this bundle, preserving the folder structure.
4. Visit https://www.vartexengg.com — the site should load.

## Add a new blog post
1. Duplicate any file in `blog/` (e.g. `blog/modular-ot-vs-conventional.html`).
2. Rename it to `blog/your-new-slug.html`.
3. Edit the title, date, and paragraphs inside the file.
4. Add a matching card to `blog.html` in the `.blog-grid` section (copy an existing `<a class="blog-card">…</a>` block and update the href, tag, title, excerpt, date).
5. Re-upload both files.

## Update contact info / services / team
Everything is inline HTML — search for the text you want to change in the relevant file and edit it directly.

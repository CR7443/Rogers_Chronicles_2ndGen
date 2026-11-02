# RogersChronicles

A plain HTML and CSS family newsletter. No build step or dependencies.

- `index.html`: the current newsletter (2026), with six reorderable family sections and at most four photo figures total.
- `photos.html`: additional current-year photos with optional captions.
- `archives.html`: available PDF editions, newest first.
- `assets/styles.css`: shared, minimal layout styles.
- `photos/2026/`: this year’s images; create a separate folder for each future year.
- `newsletters/`: annual PDFs named `rogers-chronicles-YYYY.pdf`.

## Preview in WebStorm

Open `index.html` in the editor, then use **View > Open in Browser** and choose a browser (or use the browser icon in the editor). Follow the navigation links to review all three pages. Resize the browser to check the mobile layout. You can also open `index.html` directly in a browser; all links are relative.

## Editing

Move a whole family `<section>` in `index.html` to change the order. The full names from the former people pages have been retained; those pages contained no other non-placeholder family content.

Replace a photo placeholder `<div>` with an `<img src="photos/2026/descriptive-name.jpg" alt="Describe the actual photo">` once the image exists. Add a `<figcaption>` inside the figure if useful. Move or remove the main-page photo figures as needed, keeping at most four total. Additional photos belong in `photos.html`; duplicate a gallery figure for each photo, and remove unused placeholders.

## Adding PDFs

First add the real file to `newsletters/`. Then replace the unavailable message in `index.html` with a link to the current edition. In `archives.html`, replace the empty message with a list of available editions, newest first. For example, only after the 2026 file exists:

```html
<ul>
    <li>
        2026:
        <a href="newsletters/rogers-chronicles-2026.pdf">View 2026 PDF</a>
        <a href="newsletters/rogers-chronicles-2026.pdf" download>Download 2026 PDF</a>
    </li>
</ul>
```

The site is static: adding a PDF does not automatically add links. Keep the list and current-year link in sync with files on disk. Browser settings may determine whether a PDF opens or downloads.

When starting a new year, update the newsletter, gallery, page titles, year labels, footer years, image paths, and current PDF availability message/link. Keep existing annual image folders and PDFs for the archive.

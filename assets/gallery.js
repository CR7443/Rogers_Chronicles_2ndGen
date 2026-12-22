(() => {
    'use strict';

    const gallery = document.querySelector('#year-gallery');
    const viewer = document.querySelector('.photo-viewer');
    // Each image remains a normal link if modal dialogs are unavailable.
    if (!gallery || !viewer || typeof viewer.showModal !== 'function') return;

    const links = Array.from(gallery.querySelectorAll('.gallery-photo'));
    const image = viewer.querySelector('.photo-viewer-image');
    const status = viewer.querySelector('.photo-viewer-status');
    const previous = viewer.querySelector('[data-photo-previous]');
    const next = viewer.querySelector('[data-photo-next]');
    const close = viewer.querySelector('[data-photo-close]');
    let current = 0;
    let opener;

    function showPhoto(index) {
        current = Math.max(0, Math.min(index, links.length - 1));
        const link = links[current];
        image.alt = link.querySelector('img').alt;
        image.src = link.href;
        status.textContent = `Photo ${current + 1} of ${links.length}`;
        previous.disabled = current === 0;
        next.disabled = current === links.length - 1;
    }

    gallery.addEventListener('click', (event) => {
        const link = event.target.closest('.gallery-photo');
        if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        showPhoto(links.indexOf(link));
        viewer.showModal();
    });

    previous.addEventListener('click', () => showPhoto(current - 1));
    next.addEventListener('click', () => showPhoto(current + 1));
    close.addEventListener('click', () => viewer.close());

    viewer.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            showPhoto(current + (event.key === 'ArrowRight' ? 1 : -1));
        }
    });

    viewer.addEventListener('click', (event) => {
        if (event.target !== viewer) return;
        const bounds = viewer.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
    });

    viewer.addEventListener('close', () => {
        image.removeAttribute('src');
        image.alt = '';
        opener?.focus({ preventScroll: true });
    });
})();

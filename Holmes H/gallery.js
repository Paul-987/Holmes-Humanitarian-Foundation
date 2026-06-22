document.addEventListener('DOMContentLoaded', () => {

    const filterButtons = document.querySelectorAll('.gallery-filters button');
    const galleryItems = Array.from(document.querySelectorAll('.full-gallery-grid .gallery-item'));

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    /* ===================== LIGHTBOX ===================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    let currentIndex = 0;

    function getVisibleItems() {
        return galleryItems.filter(item => item.style.display !== 'none');
    }

    function openLightbox(index) {
        const visible = getVisibleItems();
        if (!visible.length) return;
        currentIndex = index;
        const item = visible[currentIndex];
        const img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = item.querySelector('.gallery-card-label').textContent;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function showNext(step) {
        const visible = getVisibleItems();
        if (!visible.length) return;
        currentIndex = (currentIndex + step + visible.length) % visible.length;
        const item = visible[currentIndex];
        const img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = item.querySelector('.gallery-card-label').textContent;
    }

    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            const visible = getVisibleItems();
            const idx = visible.indexOf(item);
            openLightbox(idx);
        });
    });

    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-nav.prev');
    const nextBtn = lightbox.querySelector('.lightbox-nav.next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => showNext(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => showNext(1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showNext(-1);
        if (e.key === 'ArrowRight') showNext(1);
    });

});
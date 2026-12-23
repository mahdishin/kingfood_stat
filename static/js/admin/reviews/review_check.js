/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const thumbs = document.querySelectorAll('.thumb');
    const modal  = document.querySelector('.img-modal');
    const close  = document.getElementById('closeModal');
    const img    = document.getElementById('modalImg');
    const user   = document.getElementById('modalUser');
    const rate   = document.getElementById('modalRate');
    const text   = document.getElementById('modalText');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            modal.classList.add('active');
            img.src = thumb.dataset.src;
            user.textContent = thumb.dataset.user;
            rate.textContent = `⭐ ${thumb.dataset.rating} / 5`;
            text.textContent = thumb.dataset.text;
        });
    });

    const closeModal = () => modal.classList.remove('active');

    close.addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });
});

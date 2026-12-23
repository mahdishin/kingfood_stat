/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.blog-img').forEach(img => {
    img.addEventListener('load', () => {
      if (img.naturalWidth < 400 || img.naturalHeight < 300) {
        img.style.filter = 'blur(1.5px) brightness(0.95)';
      }
    });
  });
});

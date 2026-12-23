/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('time.local-dt').forEach(function (el) {
    var iso = el.getAttribute('data-iso');
    if (!iso) return;
    var d = new Date(iso);
    el.textContent = d.toLocaleString();
    el.setAttribute('title', d.toString());
  });
});

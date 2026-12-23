/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.getElementById('insertPlaceholder')?.addEventListener('click', function () {
  const sel = document.getElementById('placeholders');
  const value = sel.value;
  if (!value) return;

  const ta = document.getElementById('body');
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  ta.value = ta.value.slice(0, start) + value + ta.value.slice(end);
  ta.focus();
  ta.selectionStart = ta.selectionEnd = start + value.length;
});

document.getElementById('repeat')?.addEventListener('change', function () {
  document.getElementById('customDaysBox').style.display =
    this.value === 'custom' ? 'block' : 'none';
});

/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const rtf = typeof Intl !== 'undefined' && Intl.RelativeTimeFormat
    ? new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' }) : null;
  const units = [['year',31536000],['month',2592000],['week',604800],['day',86400],['hour',3600],['minute',60],['second',1]];
  const now = Date.now();
  document.querySelectorAll('time.local-rel').forEach(el => {
    const iso = el.getAttribute('data-iso');
    if (!iso) return;
    const diff = Math.round((now - new Date(iso).getTime()) / 1000);
    if (rtf) for (const [u,s] of units) {
      if (Math.abs(diff) >= s || u === 'second') { el.textContent = rtf.format(Math.round(-diff/s), u); el.title = new Date(iso).toString(); break; }
    }
  });
});

(function() {
  const mainImg = document.getElementById('mainProductImage');
  const zoomBox = document.getElementById('zoomBox');
  const zoomedImg = document.getElementById('zoomedImg');
  if (!mainImg || !zoomBox) return;

  mainImg.addEventListener('mouseenter', () => {
    zoomedImg.src = mainImg.currentSrc || mainImg.src;
    zoomBox.style.display = 'block';
    requestAnimationFrame(() => { zoomBox.style.opacity = '1'; zoomBox.style.transform = 'scale(1)'; });
  });
  mainImg.addEventListener('mousemove', e => {
    const r = mainImg.getBoundingClientRect();
    const xp = Math.max(0, Math.min((e.clientX - r.left) / r.width, 1)) * 100;
    const yp = Math.max(0, Math.min((e.clientY - r.top)  / r.height, 1)) * 100;
    zoomedImg.style.transformOrigin = `${xp}% ${yp}%`;
    zoomedImg.style.transform = 'scale(2)';
  });
  mainImg.addEventListener('mouseleave', () => {
    zoomBox.style.opacity = '0'; zoomBox.style.transform = 'scale(0.9)';
    zoomedImg.style.transform = 'scale(1)';
    setTimeout(() => { zoomBox.style.display = 'none'; }, 280);
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  const cartBox = document.querySelector('.add-to-cart');
  if (!cartBox) return;

  const slug = cartBox.dataset.productSlug;
  const maxQty = 5;
  const addBtn = cartBox.querySelector('.btn-add');
  const qtyControl = cartBox.querySelector('.quantity-control');
  const qtyText = cartBox.querySelector('.quantity');
  const viewBtn = cartBox.querySelector('.btn-view-cart');
  const totalLine = document.getElementById('totalLine');
  const totalAmt = document.getElementById('totalAmt');

  const priceText = document.querySelector('.kf-price-final, .kf-price-single');
  const unitPrice = priceText ? parseFloat(priceText.textContent.replace(/[^0-9.]/g,'')) || 0 : 0;

  let qty = parseInt(qtyText?.textContent) || 0;

  function showToast(msg, type = 'success') {
    const t = document.createElement('div');
    t.className = `kf-toast ${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  function updateUI() {
    if (qty <= 0) {
      qtyControl?.classList.add('d-none');
      addBtn?.classList.remove('d-none');
      viewBtn?.classList.add('d-none');
      if (totalLine) totalLine.style.display = 'none';
    } else {
      qtyControl?.classList.remove('d-none');
      addBtn?.classList.add('d-none');
      viewBtn?.classList.remove('d-none');
      if (qtyText) qtyText.textContent = qty;
      if (totalLine) totalLine.style.display = '';
      if (totalAmt) totalAmt.textContent = `$${(qty * unitPrice).toFixed(2)}`;
    }
    const inc = cartBox.querySelector('.increase');
    if (inc) { inc.disabled = qty >= maxQty; inc.style.opacity = qty >= maxQty ? '0.4' : '1'; }
  }

  async function syncServer(newQty) {
    try {
      const r = await fetch(`/cart/set_cart_quantity/${slug}/${newQty}/`, {
        headers: { 'X-Requested-With': 'XMLHttpRequest' }, credentials: 'same-origin'
      });
      const d = await r.json();
      if (d.success) showToast(`Cart updated (${d.quantity})`);
      else showToast(d.message || 'Could not update cart', 'error');
    } catch { showToast('Network error', 'error'); }
  }

  addBtn?.addEventListener('click', async () => { qty = 1; updateUI(); await syncServer(1); });
  cartBox.querySelector('.increase')?.addEventListener('click', async () => {
    if (qty >= maxQty) { showToast(`Max ${maxQty} per order`, 'error'); return; }
    qty++; updateUI(); await syncServer(qty);
  });
  cartBox.querySelector('.decrease')?.addEventListener('click', async () => {
    qty = Math.max(0, qty - 1); updateUI(); await syncServer(qty);
  });

  updateUI();
});

document.getElementById('modalClose')?.addEventListener('click', () => {
  document.getElementById('reviewImageModal').classList.remove('open');
});
document.getElementById('reviewImageModal')?.addEventListener('click', function(e) {
  if (e.target === this) this.classList.remove('open');
});
document.querySelectorAll('.review-thumb').forEach(img => {
  img.addEventListener('click', () => {
    document.getElementById('modalImg').src = img.src;
    document.getElementById('reviewImageModal').classList.add('open');
  });
});

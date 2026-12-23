/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded', function () {

  tinymce.init({
    selector: '#content',
    height: 400,
    menubar: true,
    plugins: 'lists link image table code advlist autolink charmap preview anchor textcolor',
    toolbar: 'undo redo | formatselect | fontselect fontsizeselect | bold italic underline strikethrough | forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | code',
    content_style: 'body { font-family: Outfit, sans-serif; font-size: 16px; line-height: 1.7; color: #1a1a1a; }',
    skin: 'oxide',
    body_class: 'kf-editor-body'
  });

  function setupPreview(inputId, previewWrapId, previewImgId) {
    const input = document.getElementById(inputId);
    const wrap  = document.getElementById(previewWrapId);
    const img   = document.getElementById(previewImgId);
    if (!input) return;
    input.addEventListener('change', () => {
      const file = input.files[0];
      if (!file) { wrap.style.display = 'none'; return; }
      const reader = new FileReader();
      reader.onload = e => { img.src = e.target.result; wrap.style.display = 'block'; };
      reader.readAsDataURL(file);
    });
  }
  setupPreview('cover_list',   'preview_list',   'preview_list_img');
  setupPreview('cover_single', 'preview_single', 'preview_single_img');

  const form = document.getElementById('blog-form');
  form.addEventListener('submit', async function (e) {
    const title      = document.getElementById('title').value.trim();
    const content    = tinymce.get('content')?.getContent({ format: 'html' }).trim() || '';
    const listFile   = document.getElementById('cover_list').files[0];
    const singleFile = document.getElementById('cover_single').files[0];

    if (!title || !content || !listFile || !singleFile) {
      e.preventDefault();
      showAlert('Please fill in all required fields and upload both images.', 'error');
      return;
    }

    const dims = await getImageDims(listFile);
    if (dims.w > 570 || dims.h > 470) {
      e.preventDefault();
      showAlert('List image must not exceed 570 × 470 px.', 'error');
    }
  });

  function getImageDims(file) {
    return new Promise(resolve => {
      const fr = new FileReader();
      fr.onload = function () {
        const img = new Image();
        img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function showAlert(msg, type) {
    const existing = document.querySelector('.kf-alert.js-alert');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.className = `kf-alert ${type} js-alert`;
    el.innerHTML = `<i class="bi bi-exclamation-circle me-1"></i> ${msg}`;
    document.querySelector('.kf-page').insertBefore(el, document.getElementById('blog-form'));
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  document.querySelectorAll('.kf-file-label').forEach(label => {
    label.addEventListener('dragover', e => {
      e.preventDefault();
      label.style.borderColor = 'var(--accent)';
      label.style.background = 'var(--accent-light)';
    });
    label.addEventListener('dragleave', () => {
      label.style.borderColor = '';
      label.style.background = '';
    });
    label.addEventListener('drop', () => {
      label.style.borderColor = '';
      label.style.background = '';
    });
  });

});

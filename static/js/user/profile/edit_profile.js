/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.getElementById('changePhotoBtn').addEventListener('click', function(){
  document.getElementById('profileImage').click();
});
document.getElementById('profileImage').addEventListener('change', function(e){
  const file = e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { alert('Please select an image.'); return; }
  const reader = new FileReader();
  reader.onload = function(ev){
    const img = new Image();
    img.onload = function(){
      const canvas = document.getElementById('cropCanvas');
      const ctx = canvas.getContext('2d');
      let scale = 1;
      let dx = 0;
      let dy = 0;
      const zoom = document.getElementById('zoomRange');
      const cropper = document.getElementById('cropper');
      cropper.style.display = 'block';
      function draw(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = canvas.width/2 + dx - w/2;
        const y = canvas.height/2 + dy - h/2;
        ctx.drawImage(img, x, y, w, h);
      }
      let dragging = false;
      let sx = 0; let sy = 0;
      canvas.onmousedown = function(ev){ dragging = true; sx = ev.clientX; sy = ev.clientY; };
      window.onmouseup = function(){ dragging = false; };
      window.onmousemove = function(ev){ if(!dragging) return; dx += ev.clientX - sx; dy += ev.clientY - sy; sx = ev.clientX; sy = ev.clientY; draw(); };
      zoom.oninput = function(){ scale = parseFloat(zoom.value); draw(); };
      document.getElementById('resetCrop').onclick = function(){ scale = 1; dx = 0; dy = 0; zoom.value = '1'; draw(); };
      draw();
      const form = document.querySelector('.profile-form');
      form.addEventListener('submit', function(){
        const out = document.createElement('canvas');
        out.width = 512; out.height = 512;
        const octx = out.getContext('2d');
        const factor = out.width / canvas.width;
        const w = img.width * scale * factor;
        const h = img.height * scale * factor;
        const x = out.width/2 + dx*factor - w/2;
        const y = out.height/2 + dy*factor - h/2;
        octx.fillStyle = '#fff';
        octx.fillRect(0,0,out.width,out.height);
        octx.drawImage(img, x, y, w, h);
        const dataUrl = out.toDataURL('image/png');
        document.getElementById('avatarCropped').value = dataUrl;
        document.getElementById('avatarPreview').src = dataUrl;
      }, { once: true });
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

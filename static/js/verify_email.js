/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

let resendBtn = document.getElementById("resendBtn");
  let countdown = 120;

  function formatTime(seconds) {
    let m = Math.floor(seconds / 60);
    let s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  }

  function updateButton() {
    if (countdown <= 0) {
      resendBtn.disabled = false;
      resendBtn.textContent = "Resend Code";
    } else {
      resendBtn.textContent = `Resend Code (${formatTime(countdown)})`;
      countdown--;
      setTimeout(updateButton, 1000);
    }
  }

  document.addEventListener("DOMContentLoaded", updateButton);

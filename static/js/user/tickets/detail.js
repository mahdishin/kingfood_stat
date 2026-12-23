/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener('DOMContentLoaded', function () {
  const messages = document.querySelectorAll('.message-item');
  if (messages.length > 0) {
    const lastMessage = messages[messages.length - 1];
    lastMessage.classList.add('new-message');
    setTimeout(function () {
      lastMessage.classList.remove('new-message');
    }, 3000);
  }

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('sent') && messages.length > 0) {
    const lastMessage = messages[messages.length - 1];
    lastMessage.classList.add('new-message');
    setTimeout(function () {
      lastMessage.classList.remove('new-message');
    }, 3000);
  }
});

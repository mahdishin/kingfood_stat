/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

const categories = [
    "Iranian foods",
    "Fast foods",
    "Bread",
    "Pastries",
    "Cakes",
    "Appetizer",
    "Dessert"
];

let currentIndex = 0;
let cycleInterval = null;
let isVisible = false;
let activeTextEl = 1;

function showFloatingButton() {
    const btn = document.getElementById('floating-menu-btn');
    if (!btn) return;

    btn.classList.add('show');
    isVisible = true;
}

function hideFloatingButton() {
    const btn = document.getElementById('floating-menu-btn');
    if (!btn) return;

    btn.classList.remove('show');
    isVisible = false;
}

function updateButtonText() {
    const textEl1 = document.getElementById('btn-text-1');
    const textEl2 = document.getElementById('btn-text-2');

    if (!textEl1 || !textEl2) return;

    const currentEl = activeTextEl === 1 ? textEl1 : textEl2;
    const nextEl = activeTextEl === 1 ? textEl2 : textEl1;

    const nextText = currentIndex === 0
        ? "Menu"
        : categories[currentIndex - 1];

    nextEl.textContent = nextText;

    currentEl.classList.remove('active');
    nextEl.classList.add('active');

    activeTextEl = activeTextEl === 1 ? 2 : 1;
    currentIndex = (currentIndex + 1) % (categories.length + 1);
}

function startTextCycle() {
    if (cycleInterval) clearInterval(cycleInterval);

    cycleInterval = setInterval(updateButtonText, 2300);
}

function scrollToMenu() {
    const menuSection = document.querySelector('.menu-box');

    if (menuSection) {
        menuSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    } else {
        window.scrollTo({
            top: 700,
            behavior: 'smooth'
        });
    }
}

function handleScroll() {
    const menuSection = document.querySelector('.menu-box');

    if (!menuSection) return;

    const menuTop = menuSection.getBoundingClientRect().top;

    if (menuTop < 120) {
        hideFloatingButton();
    } else {
        showFloatingButton();
    }
}

window.addEventListener('load', () => {
    setTimeout(() => {
        showFloatingButton();
        startTextCycle();
    }, 3000);

    window.addEventListener('scroll', handleScroll);
});
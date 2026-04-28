// Gerekli HTML elementlerini seçiyoruz
const hamburgerMenu = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.nav-links');

// Hamburger menüsüne tıklama olayını dinliyoruz
hamburgerMenu.addEventListener('click', () => {
    // nav-links elementine 'active' class'ını ekleyip çıkarıyoruz.
    // CSS bu class'a göre menüyü gösterip gizleyecek.
    navLinks.classList.toggle('active');
});

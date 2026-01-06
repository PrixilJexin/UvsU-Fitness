// --- NAVBAR TOGGLE LOGIC ---
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    // Toggle active class for the X animation on the button
    navToggle.classList.toggle('active');
    
    // Toggle open class for the 3D cube dropdown
    navMenu.classList.toggle('open');
});

// Close menu if clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
    }
});
// Show mobile navigation menu when hamburger icon is clicked
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}



// Prevents the contact form from submitting if any of the fields are empty
const form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {
    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const message = form.elements['message'].value.trim();

    if (!name || !email || !message) {
        e.preventDefault();
        alert('Please fill in all fields before sending your message.');
    }
});










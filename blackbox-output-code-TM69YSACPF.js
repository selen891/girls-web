// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Mobile nav toggle (simple hamburger - add a button in HTML if needed)
const navUl = document.querySelector('nav ul');
document.querySelector('.logo').addEventListener('click', () => {
    navUl.classList.toggle('show');
});

// Form validation
if (document.getElementById('contact-form')) {
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !message) {
            alert('Please fill in all fields.');
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            alert('Please enter a valid email.');
            return;
        }
        alert('Thank you for your message!');
        this.reset();
    });
}

// Simple product slider animation (for home page)
if (document.querySelector('.product-slider')) {
    const slider = document.querySelector('.product-slider');
    let index = 0;
    setInterval(() => {
        index = (index + 1) % slider.children.length;
        slider.style
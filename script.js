// Handle Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simple validation feedback
    const name = this.querySelectorAll('input')[0].value;
    
    alert(`Thank you, ${name}! Your message has been sent to PixelPoint Media. We will contact you shortly.`);
    
    // Clear the form
    this.reset();
});

// Smooth Scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
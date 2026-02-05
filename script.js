document.addEventListener('DOMContentLoaded', () => {
    // Message Button Interaction
    const messageButton = document.getElementById('messageButton');
    const inspirationMessage = document.getElementById('inspirationMessage');
    const messages = [
        "L'innovation est la clé du progrès. Continuez à explorer et à créer !",
        "Chaque ligne de code est une opportunité de construire l'avenir.",
        "La passion pour les nouvelles avancées informatiques ouvre des portes infinies.",
        "Le développement web est un art, et vous êtes l'artiste !"
    ];
    let messageIndex = 0;

    if (messageButton && inspirationMessage) {
        messageButton.addEventListener('click', () => {
            inspirationMessage.textContent = messages[messageIndex];
            inspirationMessage.style.display = 'block';
            messageIndex = (messageIndex + 1) % messages.length; // Cycle through messages

            // Add a simple animation
            inspirationMessage.style.opacity = 0;
            let opacity = 0;
            const fadeIn = setInterval(() => {
                if (opacity >= 1) {
                    clearInterval(fadeIn);
                }
                inspirationMessage.style.opacity = opacity;
                opacity += 0.1;
            }, 50);
        });
    }

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Fade-in animation for sections on scroll
    const cards = document.querySelectorAll('.card');

    const fadeInOnScroll = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (cardTop < windowHeight - 100) { // Adjust 100px as needed
                card.classList.add('is-visible');
            } else {
                card.classList.remove('is-visible'); // Optional: remove class if scrolled back up
            }
        });
    };

    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // Run once on load to check initial positions
});
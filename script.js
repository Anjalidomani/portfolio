document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    const toggleTheme = () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Update Icon
        themeIcon.className = newTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    };

    // Initialize Theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

    themeToggleBtn.addEventListener('click', toggleTheme);

    // Text Transition
    const roles = ['Java Developer', 'Frontend Developer'];
    const roleElement = document.querySelector('.role-text');
    let roleIndex = 0;

    const rotateRole = () => {
        // Fade out
        roleElement.classList.add('fade-out'); // You need to ensure CSS supports this class state if using simple class switching or manage opacity direclty

        setTimeout(() => {
            roleIndex = (roleIndex + 1) % roles.length;
            roleElement.textContent = roles[roleIndex];

            // Fade in
            roleElement.classList.remove('fade-out');
            roleElement.classList.add('fade-in'); // Optional depending on CSS transition triggers
        }, 500); // Wait for fade out
    };

    setInterval(rotateRole, 3000);

    // Scroll Observer for Fade Up Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.section-title, .timeline-item, .project-card, .skill-category, .contact-container');
    hiddenElements.forEach((el) => {
        el.classList.add('hidden');
        observer.observe(el);
    });
});

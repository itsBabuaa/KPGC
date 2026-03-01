// Custom JavaScript for Kisan P.G. College

document.addEventListener("DOMContentLoaded", () => {
    // 1. Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Intersection Observer to trigger animation when scrolled into view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }

    // 2. Navbar Sticky padding Fix (if needed)
    // Bootstrap handles sticky-top natively well, but smooth scrolling to anchors
    // can be offset by sticky navbar height.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Faculty Grid Filtering
    const facultyFilterButtons = document.querySelectorAll('.filter-buttons .btn');
    const facultyItems = document.querySelectorAll('.faculty-item');

    if (facultyFilterButtons.length > 0 && facultyItems.length > 0) {
        facultyFilterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Reset styling for all buttons
                facultyFilterButtons.forEach(btn => {
                    btn.classList.remove('btn-primary-custom', 'active');
                    if (!btn.classList.contains('btn-outline-success')) {
                        btn.classList.add('btn-outline-success');
                        btn.style.borderColor = 'var(--primary-color)';
                        btn.style.color = 'var(--primary-color)';
                    }
                });

                // Set active button styling
                button.classList.remove('btn-outline-success');
                button.classList.add('btn-primary-custom', 'active');
                button.style.borderColor = '';
                button.style.color = '';

                // Filter logic
                const filterValue = button.getAttribute('data-filter');
                facultyItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-department') === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
});

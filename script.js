document.addEventListener('DOMContentLoaded', () => {

    // --- Intersection Observer for Reveal Animations ---
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only reveal once
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    // --- Smooth Scroll for Navigation Links ---
    // (Already handled by CSS scroll-behavior, but this is a fallback/enhancement)
    const navLinks = document.querySelectorAll('.nav-links a, .btn');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Offset for fixed nav
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- Horizontal Scroll Enhancement for Organizations ---
    const orgContainer = document.querySelector('.org-scroll-container');
    if (orgContainer) {
        orgContainer.addEventListener('wheel', (e) => {
            // Check if the wheel event is inside an image slider
            if (e.target.closest('.org-item-img-slider')) return;

            if (e.deltaY !== 0) {
                e.preventDefault();
                orgContainer.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }

    // --- Image Slider Logic ---
    const sliderWrappers = document.querySelectorAll('.slider-wrapper');
    sliderWrappers.forEach(wrapper => {
        const slider = wrapper.querySelector('.img-slider');
        const dotsContainer = wrapper.querySelector('.slider-dots');
        const prevBtn = wrapper.querySelector('.arrow-prev');
        const nextBtn = wrapper.querySelector('.arrow-next');
        const images = slider.querySelectorAll('img');

        // Hide arrows if only one image
        if (images.length <= 1) {
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
            if (dotsContainer) dotsContainer.style.display = 'none';
            return;
        }

        if (dotsContainer) {
            const dots = dotsContainer.querySelectorAll('.dot');
            slider.addEventListener('scroll', () => {
                const scrollIndex = Math.round(slider.scrollLeft / slider.offsetWidth);
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === scrollIndex);
                });
            });
        }

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent parent clicks
                slider.scrollBy({ left: -slider.offsetWidth, behavior: 'smooth' });
            });
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent parent clicks
                slider.scrollBy({ left: slider.offsetWidth, behavior: 'smooth' });
            });
        }
    });

    // --- Lightbox Modal Logic ---
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close-modal");
    const allSliderImages = document.querySelectorAll('.img-slider img');

    allSliderImages.forEach(img => {
        img.addEventListener('click', (e) => {
            e.stopPropagation();
            modal.classList.add('active');
            modalImg.src = e.target.src;
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") closeModal();
    });

    // --- Subtle Header Scroll Effect ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.padding = '0.8rem 0';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
        } else {
            nav.style.padding = '1.5rem 0';
            nav.style.boxShadow = 'none';
        }
    });
});

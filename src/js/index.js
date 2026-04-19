import '../scss/main.scss';

document.addEventListener('DOMContentLoaded', () => {

    // Sticky Header

    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.classList.add('sticky-header');
        } else {
            header.classList.remove('sticky-header');
        }
    });

    // Benefits Slider

    const slider = document.getElementById('benefitsSlider');
    if (slider) {
        const slides = slider.querySelectorAll('.slider__item');
        const currentText = document.getElementById('currentSlide');
        const totalText = document.getElementById('totalSlides');
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');

        let currentIndex = 0;

        totalText.textContent = slides.length.toString();

        function updateSlider(index) {
            slides.forEach(slide => slide.classList.remove('is-active'));
            slides[index].classList.add('is-active');
            currentText.textContent = (index + 1).toString();
        }

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlider(currentIndex);
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlider(currentIndex);
        });
    }


    // Mobile Menu

    const burger = document.getElementById('burger');
    const nav = document.getElementById('mobile-nav');

    burger.addEventListener('click', () => {
        burger.classList.toggle('is-active');
        nav.classList.toggle('is-active');
    });

    // Smooth Scroll

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Anchor tracking

    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                document.querySelectorAll('.header__nav-link').forEach(link => {
                    link.classList.remove('is-active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('is-active');
                    }
                });
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('#hero, #intro, #benefits, #footer');
    sections.forEach(section => observer.observe(section));

    // Fade on scroll

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('[data-scroll]').forEach(section => {
        scrollObserver.observe(section);
    });

});

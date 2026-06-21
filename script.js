/* ==========================================================================
   AUTOSPAELITE - INTERACTIVIDAD Y LÓGICA DE USUARIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. MENÚ RESPONSIVO (HAMBURGUESA)
       ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================
       2. EFECTO DE SCROLL EN ENCABEZADO
       ========================================== */
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================
       3. DESLIZADORES INTERACTIVOS (ANTES / DESPUÉS)
       ========================================== */
    // Slider 1: Pintura
    const paintRange = document.getElementById('paint-range');
    const paintBeforeImg = document.getElementById('paint-before-img');
    const paintHandleLine = document.getElementById('paint-handle-line');
    const paintBtn = document.getElementById('paint-btn');

    if (paintRange && paintBeforeImg && paintHandleLine && paintBtn) {
        paintRange.addEventListener('input', (e) => {
            const value = e.target.value;
            // Modificar la máscara del clip-path en la imagen "Antes"
            paintBeforeImg.style.clipPath = `polygon(0 0, ${value}% 0, ${value}% 100%, 0 100%)`;
            // Mover la línea y el botón flotante
            paintHandleLine.style.left = `${value}%`;
            paintBtn.style.left = `${value}%`;
        });
    }

    // Slider 2: Interior
    const interiorRange = document.getElementById('interior-range');
    const interiorBeforeImg = document.getElementById('interior-before-img');
    const interiorHandleLine = document.getElementById('interior-handle-line');
    const interiorBtn = document.getElementById('interior-btn');

    if (interiorRange && interiorBeforeImg && interiorHandleLine && interiorBtn) {
        interiorRange.addEventListener('input', (e) => {
            const value = e.target.value;
            interiorBeforeImg.style.clipPath = `polygon(0 0, ${value}% 0, ${value}% 100%, 0 100%)`;
            interiorHandleLine.style.left = `${value}%`;
            interiorBtn.style.left = `${value}%`;
        });
    }

    /* ==========================================
       4. ANIMACIONES AL HACER SCROLL (INTERSECTION OBSERVER)
       ========================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Dejar de observar una vez animado
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Ejecutar cuando el 15% del elemento sea visible
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================
       5. ACTIVE NAV LINK EN SCROLL
       ========================================== */
    const sections = document.querySelectorAll('section');

    const navActiveObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.5 // Ejecutar cuando el 50% de la sección esté en pantalla
    });

    sections.forEach(sec => {
        navActiveObserver.observe(sec);
    });

    /* ==========================================
       6. CARRUSEL DE TESTIMONIOS
       ========================================== */
    const testimonialTrack = document.getElementById('testimonial-track');
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');

    if (testimonialTrack && testimonialSlides.length > 0) {
        let currentSlide = 0;
        const totalSlides = testimonialSlides.length;

        const updateTestimonials = () => {
            testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateTestimonials();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
                updateTestimonials();
            });
        }

        // Cambio automático cada 8 segundos
        let autoSlide = setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateTestimonials();
        }, 8000);

        // Resetear intervalo al interactuar
        const resetInterval = () => {
            clearInterval(autoSlide);
            autoSlide = setInterval(() => {
                currentSlide = (currentSlide + 1) % totalSlides;
                updateTestimonials();
            }, 8000);
        };

        if (nextBtn) nextBtn.addEventListener('click', resetInterval);
        if (prevBtn) prevBtn.addEventListener('click', resetInterval);
    }

    /* ==========================================
       7. FORMULARIO DE CONTACTO A WHATSAPP
       ========================================== */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evitar envío estándar

            // Capturar valores
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const vehicle = document.getElementById('vehicle').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Validación básica
            if (!name || !phone || !vehicle || !service) {
                alert('Por favor, rellene todos los campos obligatorios (*).');
                return;
            }

            // Formatear mensaje para WhatsApp
            const intro = 'Hola, AutoSpaElite. Deseo reservar una cita para el lavado de mi vehículo:';
            const body = `\n\n*Detalles del Servicio:*\n• *Cliente:* ${name}\n• *Teléfono:* ${phone}\n• *Vehículo:* ${vehicle}\n• *Servicio:* ${service}`;
            const comments = message ? `\n• *Comentarios:* ${message}` : '';
            
            const fullMessage = intro + body + comments;
            const encodedMessage = encodeURIComponent(fullMessage);

            // Teléfono comercial local de AutoSpaElite (Ecuador +593)
            const whatsappNumber = '593991459927'; 
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Abrir en pestaña nueva
            window.open(whatsappUrl, '_blank');
        });
    }
});

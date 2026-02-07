// ===== MENÚ MÓVIL MEJORADO =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

// Alternar menú móvil
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Cambiar ícono entre hamburguesa y X
    const icon = hamburger.querySelector('i');
    if (mobileMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        document.body.style.overflow = 'hidden'; // Prevenir scroll
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto'; // Restaurar scroll
    }
});

// Cerrar menú al hacer clic en un enlace
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    });
});

// Cerrar menú al hacer clic fuera de él
document.addEventListener('click', (event) => {
    const isClickInsideMenu = mobileMenu.contains(event.target);
    const isClickOnHamburger = hamburger.contains(event.target);
    
    if (!isClickInsideMenu && !isClickOnHamburger && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
});

// Cerrar menú con la tecla ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
});

// ===== SMOOTH SCROLL MEJORADO =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HEADER SHADOW ON SCROLL =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// ===== ANIMACIÓN DE APARICIÓN AL SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
const animatedElements = document.querySelectorAll('.step, .service, .rate-card, .trust-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== CONTADOR ANIMADO PARA ESTADÍSTICAS =====
const counters = document.querySelectorAll('.trust-number');
const speed = 200;

const startCounter = (counter) => {
    const hasPlus = counter.dataset.plus === 'true';
    const hasPercent = counter.dataset.percent === 'true';

    const target = parseInt(counter.dataset.target, 10);
    const count = parseInt(counter.textContent.replace(/\D/g, ''), 10) || 0;

    const increment = Math.ceil(target / speed);

    if (count < target) {
        const newCount = Math.min(count + increment, target);
        counter.textContent =
            (hasPlus ? '+' : '') +
            newCount.toLocaleString('es-ES') +
            (hasPercent ? '%' : '');
        setTimeout(() => startCounter(counter), 20);
    } else {
        counter.textContent =
            (hasPlus ? '+' : '') +
            target.toLocaleString('es-ES') +
            (hasPercent ? '%' : '');
    }
};
// Iniciar contadores cuando sean visibles
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!counter.dataset.target) {
    const text = counter.textContent;

    counter.dataset.plus = text.includes('+');
    counter.dataset.percent = text.includes('%');

    const numericValue = text.replace(/\D/g, '');
    counter.dataset.target = numericValue;
    counter.textContent = '0';
}
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});

// ===== PREVENIR ZOOM EN INPUTS EN IOS =====
if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.fontSize = '16px';
        });
    });
}

// ===== MEJORAR RENDIMIENTO DE SCROLL =====
let ticking = false;
let lastScrollPosition = 0;

window.addEventListener('scroll', () => {
    lastScrollPosition = window.scrollY;
    
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Aquí se pueden agregar más efectos basados en scroll
            ticking = false;
        });
        ticking = true;
    }
});

// ===== LAZY LOADING DE IMÁGENES (si se necesita) =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===== DETECTAR DISPOSITIVO TOUCH =====
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

console.log('CJ Courier - Script cargado correctamente ✓');


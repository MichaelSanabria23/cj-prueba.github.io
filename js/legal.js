// ==========================================================================
// SCRIPT PARA PÁGINA LEGAL - CJ Courier Internacional
// ==========================================================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1. SCROLL SUAVE PARA ENLACES INTERNOS
    // ============================================
    
    // Seleccionar todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link, .footer-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtener el destino del enlace (eliminar el #)
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            // Encontrar el elemento destino
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calcular la posición del elemento (con offset para el header fijo)
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                // Scroll suave a la posición
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Actualizar URL sin recargar la página
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // ============================================
    // 2. BOTÓN PARA VOLVER ARRIBA
    // ============================================
    
    const backToTopButton = document.getElementById('backToTop');
    
    // Mostrar/ocultar el botón al hacer scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    // Scroll suave al hacer clic en el botón
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ============================================
    // 3. RESALTADO DE SECCIÓN ACTIVA
    // ============================================
    
    // Obtener todas las secciones
    const sections = document.querySelectorAll('.legal-section');
    
    // Función para resaltar la sección actual
    function highlightActiveSection() {
        // Calcular la posición actual de scroll (con offset)
        const scrollPosition = window.pageYOffset + 150;
        
        // Iterar sobre todas las secciones
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            // Verificar si la sección está en el viewport
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Resaltar la sección actual
                section.style.borderColor = 'var(--color-bordo)';
                section.style.boxShadow = '0 10px 24px rgba(122, 15, 20, 0.1)';
                
                // Resaltar el enlace de navegación correspondiente
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (correspondingLink) {
                    correspondingLink.style.backgroundColor = 'var(--color-bordo)';
                    correspondingLink.style.color = 'var(--color-white)';
                }
            } else {
                // Restaurar estilo por defecto
                section.style.borderColor = 'var(--color-gris-light)';
                section.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.05)';
                
                // Restaurar enlace de navegación
                const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (correspondingLink) {
                    correspondingLink.style.backgroundColor = '';
                    correspondingLink.style.color = '';
                }
            }
        });
    }
    
    // Ejecutar al cargar y al hacer scroll
    window.addEventListener('scroll', highlightActiveSection);
    highlightActiveSection(); // Ejecutar al cargar la página
    
    // ============================================
    // 4. ANIMACIÓN PARA LOS BLOQUES DE CONTENIDO
    // ============================================
    
    // Observador de intersección para animar elementos al entrar en el viewport
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observar todos los bloques de contenido
    const contentBlocks = document.querySelectorAll('.content-block');
    contentBlocks.forEach(block => observer.observe(block));
    
    // ============================================
    // 5. MANEJO DE TECLADO PARA ACCESIBILIDAD
    // ============================================
    
    // Navegación por teclado entre secciones
    document.addEventListener('keydown', function(e) {
        // Solo activar si no hay un campo de texto activo
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        let nextSection;
        const currentSectionId = window.location.hash || '#terminos';
        
        switch(e.key) {
            case 'ArrowDown':
            case 'PageDown':
                e.preventDefault();
                nextSection = getNextSection(currentSectionId);
                if (nextSection) {
                    document.querySelector(`a[href="#${nextSection}"]`).click();
                }
                break;
                
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                nextSection = getPreviousSection(currentSectionId);
                if (nextSection) {
                    document.querySelector(`a[href="#${nextSection}"]`).click();
                }
                break;
                
            case 'Home':
                e.preventDefault();
                document.querySelector('a[href="#terminos"]').click();
                break;
                
            case 'End':
                e.preventDefault();
                document.querySelector('a[href="#aviso"]').click();
                break;
        }
    });
    
    // Función para obtener la siguiente sección
    function getNextSection(currentSectionId) {
        const sectionIds = ['terminos', 'privacidad', 'envios', 'aviso'];
        const currentIndex = sectionIds.indexOf(currentSectionId.replace('#', ''));
        
        if (currentIndex < sectionIds.length - 1) {
            return sectionIds[currentIndex + 1];
        }
        return null;
    }
    
    // Función para obtener la sección anterior
    function getPreviousSection(currentSectionId) {
        const sectionIds = ['terminos', 'privacidad', 'envios', 'aviso'];
        const currentIndex = sectionIds.indexOf(currentSectionId.replace('#', ''));
        
        if (currentIndex > 0) {
            return sectionIds[currentIndex - 1];
        }
        return null;
    }
    
    // ============================================
    // 6. MEJORAS DE EXPERIENCIA DE USUARIO
    // ============================================
    
    // Añadir indicador visual al hacer clic en enlaces
    navLinks.forEach(link => {
        link.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        link.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // Cargar última sección visitada desde localStorage
    const lastVisitedSection = localStorage.getItem('lastVisitedSection');
    if (lastVisitedSection) {
        setTimeout(() => {
            const link = document.querySelector(`a[href="${lastVisitedSection}"]`);
            if (link) link.click();
        }, 100);
    }
    
    // Guardar última sección visitada en localStorage
    window.addEventListener('scroll', function() {
        // Usar debounce para no ejecutar esta función demasiadas veces
        clearTimeout(window.scrollTimeout);
        window.scrollTimeout = setTimeout(() => {
            let currentSectionId = '#terminos';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const scrollPosition = window.pageYOffset + 100;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSectionId = `#${section.getAttribute('id')}`;
                }
            });
            
            localStorage.setItem('lastVisitedSection', currentSectionId);
        }, 100);
    });
    
    // ============================================
    // 7. INICIALIZACIÓN Y LOGO DE CONSOLA
    // ============================================
    
    console.log('%c📦 CJ Courier Internacional - Documentos Legales', 'color: #7A0F14; font-size: 16px; font-weight: bold;');
    console.log('%cPágina legal cargada correctamente. Todas las funcionalidades están activas.', 'color: #333;');
    
    // Mostrar mensaje de bienvenida para usuarios de lectores de pantalla
    const welcomeMessage = document.createElement('div');
    welcomeMessage.setAttribute('aria-live', 'polite');
    welcomeMessage.setAttribute('aria-atomic', 'true');
    welcomeMessage.className = 'sr-only';
    welcomeMessage.textContent = 'Bienvenido a la página de documentos legales de CJ Courier Internacional. Use las teclas de flecha arriba y abajo para navegar entre secciones.';
    document.body.appendChild(welcomeMessage);
    
    // Eliminar el mensaje después de unos segundos
    setTimeout(() => {
        welcomeMessage.remove();
    }, 5000);
});

// Clase CSS para elementos solo accesibles a lectores de pantalla
const screenReaderCSS = `
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`;

// Añadir estilos para accesibilidad
const styleElement = document.createElement('style');
styleElement.textContent = screenReaderCSS;
document.head.appendChild(styleElement);
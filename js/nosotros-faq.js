/**
 * Script para la funcionalidad de la página "Nosotros + FAQ"
 * CJ Courier Internacional
 * Funcionalidades principales:
 * 1. Acordeón para preguntas frecuentes
 * 2. Animaciones suaves al interactuar
 * 3. Comportamiento responsive
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================================
    // 1. FUNCIONALIDAD DEL ACORDEÓN FAQ
    // ===========================================
    
    // Seleccionar todos los elementos de preguntas frecuentes
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Función para alternar el estado de un item FAQ
    function toggleFaqItem(item) {
        // Cerrar todos los items primero (si se quiere comportamiento de solo uno abierto a la vez)
        // Si se quiere que varios puedan estar abiertos a la vez, comentar estas líneas
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
                const otherAnswer = otherItem.querySelector('.faq-answer');
                otherAnswer.style.maxHeight = null;
            }
        });
        
        // Alternar estado del item clickeado
        item.classList.toggle('active');
        const answer = item.querySelector('.faq-answer');
        
        // Expandir o contraer la respuesta
        if (item.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = null;
        }
    }
    
    // Añadir evento click a cada pregunta
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => toggleFaqItem(item));
        
        // Añadir soporte para teclado (accesibilidad)
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFaqItem(item);
            }
        });
    });
    
    // ===========================================
    // 2. ANIMACIONES SUAVES AL HACER SCROLL
    // ===========================================
    
    // Función para animar elementos al hacer scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.about-block, .value-item, .faq-category');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Configurar animaciones iniciales
    const animatedElements = document.querySelectorAll('.about-block, .value-item, .faq-category');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Ejecutar animaciones al cargar y al hacer scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // ===========================================
    // 3. EFECTOS HOVER MEJORADOS PARA BOTONES/ENLACES
    // ===========================================
    
    // Añadir efecto hover a los enlaces del footer
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
    
    // ===========================================
    // 4. MEJORAS DE ACCESIBILIDAD
    // ===========================================
    
    // Asegurar que todos los elementos interactivos sean accesibles por teclado
    const interactiveElements = document.querySelectorAll('.faq-question, .footer-links a');
    interactiveElements.forEach(element => {
        element.setAttribute('tabindex', '0');
    });
    
    // ===========================================
    // 5. INICIALIZAR PRIMER FAQ ABIERTO (OPCIONAL)
    // ===========================================
    
    // Descomentar la siguiente línea si se quiere que la primera pregunta
    // aparezca abierta al cargar la página
    // if (faqItems.length > 0) toggleFaqItem(faqItems[0]);
    
    // ===========================================
    // 6. RESPONSIVE ADJUSTMENTS
    // ===========================================
    
    // Ajustar altura de respuestas FAQ en dispositivos móviles
    function adjustFaqHeights() {
        if (window.innerWidth <= 768) {
            document.querySelectorAll('.faq-item.active .faq-answer').forEach(answer => {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            });
        }
    }
    
    // Ejecutar al cambiar el tamaño de la ventana
    window.addEventListener('resize', adjustFaqHeights);
    
    // ===========================================
    // 7. CONSOLA DE INICIALIZACIÓN (solo desarrollo)
    // ===========================================
    
    console.log('Página "Nosotros + FAQ" de CJ Courier Internacional cargada correctamente');
    console.log('Funcionalidades activas: Acordeón FAQ, Animaciones scroll, Efectos hover');
});

/**
 * Función auxiliar para agregar nuevas preguntas frecuentes
 * Esta función puede ser llamada desde la consola para agregar preguntas dinámicamente
 * 
 * @param {string} categoryTitle - Título de la categoría
 * @param {string} question - Texto de la pregunta
 * @param {string} answer - Texto de la respuesta
 * @param {boolean} addToExistingCategory - Si es true, busca categoría existente
 */
function addNewFAQ(categoryTitle, question, answer, addToExistingCategory = true) {
    // Implementación para agregar nuevas preguntas dinámicamente
    // Esta función puede ser extendida según necesidades específicas
    console.log('Función para agregar nuevas preguntas frecuentes');
    console.log('Parámetros recibidos:', { categoryTitle, question, answer, addToExistingCategory });
    
    // En una implementación completa, aquí se agregaría el HTML dinámicamente
    // y se volvería a enlazar los eventos al nuevo elemento
}
// VERSIÓN SIMPLIFICADA - PARA PROBAR QUE FUNCIONE

// Datos básicos de servicios
const servicios = {
    aereo: {
        title: 'Env\u00edo a\u00e9reo',
        subtitle: 'Entrega r\u00e1pida y segura de paquetes con seguimiento en tiempo real',
        icon: 'fa-plane',
        breadcrumb: 'Env\u00edo A\u00e9reo'
    },
    maritimo: {
        title: 'Env\u00edo mar\u00edtimo',
        subtitle: 'Soluci\u00f3n econ\u00f3mica para env\u00edos de mayor volumen o peso',
        icon: 'fa-ship',
        breadcrumb: 'Env\u00edo Mar\u00edtimo'
    },
    compramos: {
        title: 'Compramos por vos',
        subtitle: 'Asistencia en compras internacionales',
        icon: 'fa-hand-holding-usd',
        breadcrumb: 'Compramos por Vos'
    }
};

// Función principal
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página cargada - verificando parámetros...');
    
    // Obtener parámetro de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const servicioId = urlParams.get('servicio');
    
    console.log('Parámetro servicio:', servicioId);
    
    // Si no hay parámetro, usar aereo por defecto
    const servicio = servicios[servicioId] || servicios['aereo'];
    
    console.log('Servicio seleccionado:', servicio);
    
    // Actualizar la página
    actualizarPagina(servicio);
    
    // Configurar botón de contacto
    document.getElementById('contact-btn').addEventListener('click', function() {
        alert(`Contactar sobre: ${servicio.title}\n\nEn una versión completa, esto abriría un formulario de contacto.`);
    });
});

// Función para actualizar la página
function actualizarPagina(servicio) {
    // 1. Actualizar breadcrumb
    document.getElementById('breadcrumb-service').textContent = servicio.breadcrumb;
    
    // 2. Actualizar icono
    const iconElement = document.getElementById('service-icon-large');
    iconElement.innerHTML = `<i class="fas ${servicio.icon}"></i>`;
    
    // 3. Actualizar título
    document.getElementById('service-title').textContent = servicio.title;
    
    // 4. Actualizar subtítulo
    document.getElementById('service-subtitle').textContent = servicio.subtitle;
    
    // 5. Actualizar contenido principal
    const contentContainer = document.getElementById('service-content');
    
    contentContainer.innerHTML = `
        <div class="content-section">
            <h2 class="section-title">Descripción del servicio</h2>
            <div class="content-box">
                <p>Este es el servicio de <strong>${servicio.title}</strong> de CJ Courier Internacional.</p>
                <p>${servicio.subtitle}</p>
                
                <h3 style="margin-top: 20px; color: #7A0F14;">Características:</h3>
                <ul style="list-style: none; padding-left: 0; margin-top: 10px;">
                    <li style="padding: 8px 0; border-bottom: 1px dashed #ddd;">
                        <i class="fas fa-check" style="color: #7A0F14; margin-right: 10px;"></i>
                        Servicio profesional y confiable
                    </li>
                    <li style="padding: 8px 0; border-bottom: 1px dashed #ddd;">
                        <i class="fas fa-check" style="color: #7A0F14; margin-right: 10px;"></i>
                        Soporte especializado
                    </li>
                    <li style="padding: 8px 0;">
                        <i class="fas fa-check" style="color: #7A0F14; margin-right: 10px;"></i>
                        Seguimiento y garantía
                    </li>
                </ul>
            </div>
        </div>
        
        <div class="content-section">
            <h2 class="section-title">¿Necesitas más información?</h2>
            <div class="content-box">
                <p>Contáctanos para obtener una cotización personalizada o resolver tus dudas sobre este servicio.</p>
                <p style="margin-top: 15px; font-weight: 500;">
                    <i class="fas fa-phone" style="color: #7A0F14; margin-right: 10px;"></i>
                    Teléfono: +1 (800) 123-4567
                </p>
                <p style="font-weight: 500;">
                    <i class="fas fa-envelope" style="color: #7A0F14; margin-right: 10px;"></i>
                    Email: info@cjcourier.com
                </p>
            </div>
        </div>
    `;
    
    // Agregar estilos para las secciones
    const style = document.createElement('style');
    style.textContent = `
        .content-section {
            margin-bottom: 40px;
        }
        
        .section-title {
            color: #7A0F14;
            font-size: 1.5rem;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 2px solid #F2F2F2;
        }
        
        .content-box {
            background-color: #F8F9FA;
            padding: 25px;
            border-radius: 8px;
            border-left: 4px solid #7A0F14;
        }
    `;
    document.head.appendChild(style);
    
    // 6. Actualizar título de la página
    document.title = `${servicio.title} - Detalles | CJ Courier Internacional`;
    
    console.log('Página actualizada correctamente');
}
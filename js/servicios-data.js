// Base de datos completa de servicios de CJ Courier
const serviciosData = {
    aereo: {
        id: 'aereo',
        title: 'Env\u00edo a\u00e9reo',
        subtitle: 'Entrega r\u00e1pida y segura de paquetes con seguimiento en tiempo real',
        icon: 'fa-plane',
        breadcrumb: 'Env\u00edo A\u00e9reo',
        description: `
            <p>Nuestro servicio de <strong>Envío Aéreo</strong> está diseñado para transportar sus paquetes de manera rápida, segura y eficiente a cualquier destino del mundo. Utilizamos las principales aerolíneas comerciales y de carga para garantizar los tiempos de entrega más competitivos del mercado.</p>
            
            <p>Con más de 10 años de experiencia en logística internacional, hemos optimizado cada paso del proceso para ofrecerle tranquilidad y confianza. Desde la recogida en sus instalaciones hasta la entrega en destino, nos encargamos de toda la coordinación, documentación y seguimiento.</p>
            
            <div class="info-grid">
                <div class="info-item">
                    <h3><i class="fas fa-map-marked-alt"></i> Áreas de cobertura</h3>
                    <p>Cobertura global a más de 200 países y territorios, con conexiones directas a las principales ciudades del mundo.</p>
                </div>
                <div class="info-item">
                    <h3><i class="fas fa-history"></i> Tiempos de entrega</h3>
                    <p>Entrega internacional express en 24-72 horas, dependiendo del destino y condiciones aduaneras.</p>
                </div>
                <div class="info-item">
                    <h3><i class="fas fa-user-shield"></i> Políticas de seguridad</h3>
                    <p>Máximos estándares de seguridad en la manipulación, empaque y transporte de sus mercancías.</p>
                </div>
            </div>
        `,
        features: [
            { icon: 'fas fa-shipping-fast', title: 'Entrega rápida', text: 'Tiempos de entrega optimizados utilizando las rutas más eficientes disponibles.' },
            { icon: 'fas fa-map-marked-alt', title: 'Seguimiento en tiempo real', text: 'Monitoreo GPS de su envío desde la recogida hasta la entrega final.' },
            { icon: 'fas fa-shield-alt', title: 'Seguro incluido', text: 'Protección básica contra pérdida o daño, con opciones de cobertura ampliada.' },
            { icon: 'fas fa-headset', title: 'Soporte 24/7', text: 'Asistencia personalizada disponible las 24 horas, los 7 días de la semana.' },
            { icon: 'fas fa-file-invoice', title: 'Gestión documental', text: 'Nos encargamos de toda la documentación aduanal requerida para su envío.' },
            { icon: 'fas fa-bell', title: 'Alertas proactivas', text: 'Notificaciones por SMS y email sobre el estado de su envío en cada etapa.' }
        ],
        requirements: [
            'Peso máximo por paquete: 70 kg',
            'Dimensiones máximas: 120 cm (largo) x 80 cm (ancho) x 80 cm (alto)',
            'Peso mínimo facturable: 0.5 kg',
            'Factura comercial original',
            'Lista de empaque detallada',
            'Certificados especiales según producto'
        ],
        price: 'Desde $45/kg',
        contactEmail: 'aereo@cjcourier.com'
    },
    maritimo: {
        id: 'maritimo',
        title: 'Env\u00edo mar\u00edtimo',
        subtitle: 'Soluci\u00f3n econ\u00f3mica para env\u00edos de mayor volumen o peso',
        icon: 'fa-ship',
        breadcrumb: 'Env\u00edo Mar\u00edtimo',
        description: `
            <p>Nuestro servicio de <strong>Envío Marítimo</strong> es la solución ideal para cargas pesadas y voluminosas que no requieren entrega inmediata. Ofrecemos opciones FCL (contenedor completo) y LCL (contenedor compartido) para optimizar costos según sus necesidades.</p>
            
            <p>Coordinamos todo el proceso logístico desde la recogida en origen hasta la entrega en destino, incluyendo transporte terrestre, almacenamiento temporal y trámites aduaneros. Nuestra red de puertos asociados garantiza los mejores tiempos de tránsito.</p>
            
            <div class="info-grid">
                <div class="info-item">
                    <h3><i class="fas fa-ship"></i> Tipos de contenedor</h3>
                    <p>FCL (contenedor completo 20´/40´) y LCL (contenedor compartido) según sus necesidades.</p>
                </div>
                <div class="info-item">
                    <h3><i class="fas fa-clock"></i> Tiempos de tránsito</h3>
                    <p>Entre 15-45 días según la ruta marítima y destino final.</p>
                </div>
                <div class="info-item">
                    <h3><i class="fas fa-map-marker-alt"></i> Puertos de origen/destino</h3>
                    <p>Cobertura en los principales puertos del mundo con agentes locales.</p>
                </div>
            </div>
        `,
        features: [
            { icon: 'fas fa-money-bill-wave', title: 'Costo eficiente', text: 'La opción más económica para grandes volúmenes y pesos.' },
            { icon: 'fas fa-boxes', title: 'Gran capacidad', text: 'Ideal para maquinaria industrial, materias primas y productos a granel.' },
            { icon: 'fas fa-route', title: 'Rutas globales', text: 'Conexiones entre los principales puertos del mundo.' },
            { icon: 'fas fa-file-contract', title: 'Gestión aduanal', text: 'Asesoría especializada en trámites marítimos y aduanales.' },
            { icon: 'fas fa-shield-alt', title: 'Seguro marítimo', text: 'Cobertura específica para transporte marítimo internacional.' },
            { icon: 'fas fa-warehouse', title: 'Almacenamiento', text: 'Servicios de almacenaje portuario incluido según necesidad.' }
        ],
        requirements: [
            'Sin límite de peso (hasta capacidad del contenedor)',
            'Contenedor 20´: 33 m³, 28 toneladas',
            'Contenedor 40´: 67 m³, 26 toneladas',
            'Conocimiento de Embarque (Bill of Lading)',
            'Factura comercial y lista de empaque',
            'Certificados de origen y otros documentos especializados'
        ],
        price: 'Desde $850/contenedor',
        contactEmail: 'maritimo@cjcourier.com'
    },
    compramos: {
        id: 'compramos',
        title: 'Compramos por vos',
        subtitle: 'Asistencia en compras internacionales',
        icon: 'fa-hand-holding-usd',
        breadcrumb: 'Compramos por Vos',
        description: `
            <p>El servicio <strong>Compramos por Vos</strong> está diseñado para adquirir productos de tiendas internacionales que no aceptan tarjetas de crédito locales o requieren dirección de facturación dentro del país de origen.</p>
            
            <p>Actuamos como su comprador local en el país de origen. Nos encargamos de toda la transacción, desde la compra hasta el envío internacional, incluyendo la gestión de impuestos y trámites aduaneros.</p>
            
            <div class="info-grid">
                <div class="info-item">
                    <h3><i class="fas fa-globe"></i> Países de compra</h3>
                    <p>EEUU, China, Japón, Corea, Alemania, Reino Unido y más de 30 países adicionales.</p>
                </div>
                <div class="info-item">
                    <h3><i class="fas fa-shipping-fast"></i> Proceso integrado</h3>
                    <p>Compra, recepción, empaque y envío internacional en un solo servicio.</p>
                </div>
                <div class="info-item">
                    <h3><i class="fas fa-user-tie"></i> Asesoría personal</h3>
                    <p>Asistencia en selección de productos, negociación y resolución de problemas.</p>
                </div>
            </div>
        `,
        features: [
            { icon: 'fas fa-store', title: 'Acceso exclusivo', text: 'Compra en tiendas que no aceptan tarjetas internacionales.' },
            { icon: 'fas fa-home', title: 'Dirección local', text: 'Dirección de facturación y recepción en el país de origen.' },
            { icon: 'fas fa-search', title: 'Inspección previa', text: 'Revisión de productos antes del envío internacional.' },
            { icon: 'fas fa-boxes', title: 'Consolidación', text: 'Agrupación de múltiples compras en un solo envío.' },
            { icon: 'fas fa-file-import', title: 'Trámites aduanales', text: 'Asesoría en impuestos y regulaciones de importación.' },
            { icon: 'fas fa-headset', title: 'Soporte integral', text: 'Ayuda en comunicación con vendedores y resolución de disputas.' }
        ],
        requirements: [
            'Enlace exacto del producto deseado',
            'Especificaciones técnicas (talla, color, modelo)',
            'Presupuesto máximo disponible',
            'Depósito inicial del 50% para iniciar la compra',
            'Saldo al confirmar disponibilidad y costo total',
            'Comisión de servicio: 15% del valor de compra'
        ],
        price: 'Comisión desde 15%',
        contactEmail: 'compramos@cjcourier.com'
    }
};
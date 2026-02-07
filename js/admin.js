// Panel de Administración CJ Courier Internacional
// Script principal para funcionalidades del panel

document.addEventListener('DOMContentLoaded', function() {
    // Datos de ejemplo para simular una base de datos
    const sampleUsers = [
        { id: 1, name: "Ana Rodríguez", email: "ana.rodriguez@email.com", city: "Ciudad de México", registration: "15/08/2023", status: "active" },
        { id: 2, name: "Carlos Mendoza", email: "carlos.mendoza@email.com", city: "Guadalajara", registration: "10/09/2023", status: "active" },
        { id: 3, name: "Laura Vargas", email: "laura.vargas@email.com", city: "Monterrey", registration: "05/09/2023", status: "blocked" },
        { id: 4, name: "Roberto Silva", email: "roberto.silva@email.com", city: "Puebla", registration: "22/08/2023", status: "active" },
        { id: 5, name: "María González", email: "maria.gonzalez@email.com", city: "Querétaro", registration: "18/09/2023", status: "active" },
        { id: 6, name: "Javier López", email: "javier.lopez@email.com", city: "Tijuana", registration: "12/09/2023", status: "active" },
        { id: 7, name: "Patricia Herrera", email: "patricia.herrera@email.com", city: "León", registration: "03/09/2023", status: "blocked" },
        { id: 8, name: "Fernando Castro", email: "fernando.castro@email.com", city: "Cancún", registration: "28/08/2023", status: "active" },
        { id: 9, name: "Sofía Ramírez", email: "sofia.ramirez@email.com", city: "Mérida", registration: "21/09/2023", status: "active" },
        { id: 10, name: "Ricardo Ortega", email: "ricardo.ortega@email.com", city: "San Luis Potosí", registration: "14/09/2023", status: "active" }
    ];

    const samplePackages = [
        { code: "CJ-12345-678", user: "Ana Rodríguez", type: "aéreo", status: "transit", location: "Centro de Distribución CDMX", entry: "10/09/2023", estimated: "18/09/2023" },
        { code: "CJ-98765-432", user: "Carlos Mendoza", type: "marítimo", status: "delivered", location: "Entregado", entry: "05/09/2023", estimated: "15/09/2023" },
        { code: "CJ-54321-987", user: "Laura Vargas", type: "aéreo", status: "review", location: "Aduana Guadalajara", entry: "12/09/2023", estimated: "20/09/2023" },
        { code: "CJ-13579-246", user: "Roberto Silva", type: "aéreo", status: "transit", location: "Centro Logístico Monterrey", entry: "14/09/2023", estimated: "22/09/2023" },
        { code: "CJ-24680-135", user: "María González", type: "marítimo", status: "pending", location: "Puerto Veracruz", entry: "18/09/2023", estimated: "28/09/2023" },
        { code: "CJ-11223-344", user: "Javier López", type: "aéreo", status: "transit", location: "Aeropuerto Internacional", entry: "16/09/2023", estimated: "24/09/2023" },
        { code: "CJ-55667-788", user: "Patricia Herrera", type: "aéreo", status: "delivered", location: "Entregado", entry: "08/09/2023", estimated: "16/09/2023" },
        { code: "CJ-99001-122", user: "Fernando Castro", type: "marítimo", status: "transit", location: "Centro de Distribución GDL", entry: "19/09/2023", estimated: "30/09/2023" },
        { code: "CJ-33445-566", user: "Sofía Ramírez", type: "aéreo", status: "review", location: "Revisión Aduanal", entry: "20/09/2023", estimated: "28/09/2023" },
        { code: "CJ-77889-900", user: "Ricardo Ortega", type: "aéreo", status: "transit", location: "Centro Logístico Puebla", entry: "21/09/2023", estimated: "29/09/2023" }
    ];

    // Variables globales
    let currentPage = 'dashboard';
    let currentUsersPage = 1;
    const usersPerPage = 5;

    // Inicialización
    initDate();
    initSidebar();
    initModal();
    loadDashboard();
    loadUsersTable();
    loadPackagesTable();
    initEventListeners();
    initSettings();

    // Configurar la fecha actual
    function initDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('current-date').textContent = now.toLocaleDateString('es-ES', options);
    }

    // Sidebar - Menú lateral
    function initSidebar() {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.getElementById('menu-toggle');
        const sidebarToggle = document.getElementById('sidebar-toggle');
        const menuItems = document.querySelectorAll('.sidebar-menu a');
        const logoutBtn = document.getElementById('logout-btn');

        // Alternar sidebar en móviles/tablets
        menuToggle.addEventListener('click', function() {
            sidebar.classList.add('active');
        });

        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.remove('active');
        });

        // Cambiar sección activa
        menuItems.forEach(item => {
            item.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#logout') {
                    e.preventDefault();
                    return;
                }
                
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                
                // Actualizar menú activo
                menuItems.forEach(i => i.parentElement.classList.remove('active'));
                this.parentElement.classList.add('active');
                
                // Cambiar sección de contenido
                switchSection(targetId);
                
                // Cerrar sidebar en móviles
                if (window.innerWidth <= 992) {
                    sidebar.classList.remove('active');
                }
            });
        });

        // Cerrar sesión
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('¿Está seguro de que desea cerrar sesión?')) {
                alert('Sesión cerrada correctamente. Redirigiendo a la página de inicio de sesión...');
                // En una implementación real, aquí se redirigiría al login
                // window.location.href = 'login.html';
            }
        });
    }

    // Cambiar sección de contenido
    function switchSection(sectionId) {
        // Ocultar todas las secciones
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Mostrar sección seleccionada
        document.getElementById(sectionId).classList.add('active');
        
        // Actualizar título de la página
        const pageTitle = document.getElementById('page-title');
        const sectionTitles = {
            'dashboard': 'Dashboard',
            'usuarios': 'Gestión de Usuarios',
            'paquetes': 'Gestión de Paquetes',
            'seguimiento': 'Seguimiento',
            'reportes': 'Reportes y Estadísticas',
            'configuracion': 'Configuración del Sistema'
        };
        
        pageTitle.textContent = sectionTitles[sectionId] || 'Dashboard';
        currentPage = sectionId;
    }

    // Cargar datos del dashboard
    function loadDashboard() {
        // Actualizar conteos con datos reales
        document.getElementById('user-count').textContent = '1,245';
        document.getElementById('transit-count').textContent = '347';
        document.getElementById('delivered-count').textContent = '2,891';
        document.getElementById('review-count').textContent = '23';
    }

    // Cargar tabla de usuarios
    function loadUsersTable(page = 1) {
        const tbody = document.querySelector('#users-table tbody');
        tbody.innerHTML = '';
        
        // Calcular índices para la paginación
        const startIndex = (page - 1) * usersPerPage;
        const endIndex = startIndex + usersPerPage;
        const pageUsers = sampleUsers.slice(startIndex, endIndex);
        
        // Llenar tabla con datos
        pageUsers.forEach(user => {
            const statusClass = user.status === 'active' ? 'status-active' : 'status-blocked';
            const statusText = user.status === 'active' ? 'Activo' : 'Bloqueado';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.city}</td>
                <td>${user.registration}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-action btn-view" title="Ver detalles" data-id="${user.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-action btn-edit" title="Editar datos" data-id="${user.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-action ${user.status === 'active' ? 'btn-block' : 'btn-activate'}" 
                                title="${user.status === 'active' ? 'Bloquear usuario' : 'Activar usuario'}" 
                                data-id="${user.id}" data-status="${user.status}">
                            <i class="fas ${user.status === 'active' ? 'fa-ban' : 'fa-check'}"></i>
                        </button>
                        <button class="btn-action btn-delete" title="Eliminar usuario" data-id="${user.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
        
        // Actualizar información de paginación
        document.getElementById('users-start').textContent = startIndex + 1;
        document.getElementById('users-end').textContent = Math.min(endIndex, sampleUsers.length);
        document.getElementById('users-total').textContent = sampleUsers.length;
        
        const totalPages = Math.ceil(sampleUsers.length / usersPerPage);
        document.getElementById('page-numbers').textContent = `${page} de ${totalPages}`;
        
        currentUsersPage = page;
        
        // Habilitar/deshabilitar botones de paginación
        document.getElementById('prev-page').disabled = page === 1;
        document.getElementById('next-page').disabled = page === totalPages;
    }

    // Cargar tabla de paquetes
    function loadPackagesTable() {
        const tbody = document.querySelector('#packages-table tbody');
        tbody.innerHTML = '';
        
        // Obtener filtros
        const statusFilter = document.getElementById('status-filter').value;
        const searchFilter = document.getElementById('search-package').value.toLowerCase();
        
        // Filtrar paquetes
        let filteredPackages = samplePackages;
        
        if (statusFilter !== 'all') {
            filteredPackages = filteredPackages.filter(pkg => pkg.status === statusFilter);
        }
        
        if (searchFilter) {
            filteredPackages = filteredPackages.filter(pkg => 
                pkg.code.toLowerCase().includes(searchFilter) || 
                pkg.user.toLowerCase().includes(searchFilter)
            );
        }
        
        // Llenar tabla con datos filtrados
        filteredPackages.forEach(pkg => {
            let statusClass, statusText;
            
            switch(pkg.status) {
                case 'transit':
                    statusClass = 'status-transit';
                    statusText = 'En tránsito';
                    break;
                case 'delivered':
                    statusClass = 'status-delivered';
                    statusText = 'Entregado';
                    break;
                case 'review':
                    statusClass = 'status-review';
                    statusText = 'En revisión';
                    break;
                case 'pending':
                    statusClass = 'status-pending';
                    statusText = 'Pendiente';
                    break;
                default:
                    statusClass = 'status-pending';
                    statusText = 'Pendiente';
            }
            
            const typeText = pkg.type === 'aéreo' ? 'Aéreo' : 'Marítimo';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${pkg.code}</strong></td>
                <td>${pkg.user}</td>
                <td>${typeText}</td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>${pkg.location}</td>
                <td>${pkg.entry}</td>
                <td>${pkg.estimated}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-action btn-view" title="Ver historial" data-code="${pkg.code}">
                            <i class="fas fa-history"></i>
                        </button>
                        <button class="btn-action btn-edit" title="Editar estado" data-code="${pkg.code}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-action" title="Actualizar ubicación" data-code="${pkg.code}" style="background-color: var(--info-color); color: white;">
                            <i class="fas fa-map-marker-alt"></i>
                        </button>
                        <button class="btn-action btn-delete" title="Eliminar registro" data-code="${pkg.code}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    // Inicializar modal
    function initModal() {
        const modalOverlay = document.getElementById('modal-overlay');
        const modalClose = document.getElementById('modal-close');
        
        // Cerrar modal al hacer clic en la X
        modalClose.addEventListener('click', function() {
            modalOverlay.style.display = 'none';
        });
        
        // Cerrar modal al hacer clic fuera del contenido
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                modalOverlay.style.display = 'none';
            }
        });
        
        // Cerrar modal con tecla ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
                modalOverlay.style.display = 'none';
            }
        });
    }

    // Mostrar modal con contenido específico
    function showModal(title, content) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = content;
        document.getElementById('modal-overlay').style.display = 'flex';
    }

    // Formulario para agregar/editar usuario
    function getUserForm(userId = null) {
        let user = null;
        if (userId) {
            user = sampleUsers.find(u => u.id === userId);
        }
        
        return `
            <form id="user-form">
                <div class="form-group">
                    <label for="form-name">Nombre completo:</label>
                    <input type="text" id="form-name" value="${user ? user.name : ''}" required>
                </div>
                <div class="form-group">
                    <label for="form-email">Email:</label>
                    <input type="email" id="form-email" value="${user ? user.email : ''}" required>
                </div>
                <div class="form-group">
                    <label for="form-city">Ciudad:</label>
                    <input type="text" id="form-city" value="${user ? user.city : ''}" required>
                </div>
                ${userId ? `
                <div class="form-group">
                    <label for="form-status">Estado:</label>
                    <select id="form-status">
                        <option value="active" ${user && user.status === 'active' ? 'selected' : ''}>Activo</option>
                        <option value="blocked" ${user && user.status === 'blocked' ? 'selected' : ''}>Bloqueado</option>
                    </select>
                </div>
                ` : ''}
                <div class="form-actions" style="display: flex; gap: 15px; margin-top: 25px;">
                    <button type="submit" class="btn-primary">${userId ? 'Guardar Cambios' : 'Agregar Usuario'}</button>
                    <button type="button" class="btn-secondary" id="cancel-form">Cancelar</button>
                    ${userId ? `<button type="button" class="btn-secondary" style="background-color: var(--danger-color); color: white; border: none;" id="delete-user">Eliminar Usuario</button>` : ''}
                </div>
            </form>
        `;
    }

    // Formulario para agregar/editar paquete
    function getPackageForm(packageCode = null) {
        let pkg = null;
        if (packageCode) {
            pkg = samplePackages.find(p => p.code === packageCode);
        }
        
        return `
            <form id="package-form">
                <div class="form-group">
                    <label for="form-code">Código de seguimiento:</label>
                    <input type="text" id="form-code" value="${pkg ? pkg.code : 'CJ-' + Math.floor(10000 + Math.random() * 90000) + '-' + Math.floor(100 + Math.random() * 900)}" ${pkg ? 'readonly' : ''} required>
                </div>
                <div class="form-group">
                    <label for="form-user">Usuario asociado:</label>
                    <select id="form-user" required>
                        <option value="">Seleccionar usuario...</option>
                        ${sampleUsers.filter(u => u.status === 'active').map(u => `<option value="${u.name}" ${pkg && pkg.user === u.name ? 'selected' : ''}>${u.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label for="form-type">Tipo de envío:</label>
                    <select id="form-type" required>
                        <option value="aéreo" ${pkg && pkg.type === 'aéreo' ? 'selected' : ''}>Aéreo</option>
                        <option value="marítimo" ${pkg && pkg.type === 'marítimo' ? 'selected' : ''}>Marítimo</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="form-status">Estado del paquete:</label>
                    <select id="form-status" required>
                        <option value="pending" ${pkg && pkg.status === 'pending' ? 'selected' : ''}>Pendiente</option>
                        <option value="transit" ${pkg && pkg.status === 'transit' ? 'selected' : ''}>En tránsito</option>
                        <option value="review" ${pkg && pkg.status === 'review' ? 'selected' : ''}>En revisión</option>
                        <option value="delivered" ${pkg && pkg.status === 'delivered' ? 'selected' : ''}>Entregado</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="form-location">Ubicación actual:</label>
                    <input type="text" id="form-location" value="${pkg ? pkg.location : ''}" required>
                </div>
                <div class="form-group">
                    <label for="form-entry">Fecha de ingreso:</label>
                    <input type="date" id="form-entry" value="${pkg ? pkg.entry.split('/').reverse().join('-') : new Date().toISOString().split('T')[0]}" required>
                </div>
                <div class="form-group">
                    <label for="form-estimated">Fecha estimada de entrega:</label>
                    <input type="date" id="form-estimated" value="${pkg ? pkg.estimated.split('/').reverse().join('-') : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}" required>
                </div>
                <div class="form-actions" style="display: flex; gap: 15px; margin-top: 25px;">
                    <button type="submit" class="btn-primary">${pkg ? 'Guardar Cambios' : 'Agregar Paquete'}</button>
                    <button type="button" class="btn-secondary" id="cancel-form">Cancelar</button>
                    ${pkg ? `<button type="button" class="btn-secondary" style="background-color: var(--danger-color); color: white; border: none;" id="delete-package">Eliminar Paquete</button>` : ''}
                </div>
            </form>
        `;
    }

    // Inicializar configuraciones
    function initSettings() {
        // Tabs de configuración
        const settingsTabs = document.querySelectorAll('.settings-tab');
        settingsTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Actualizar tabs activos
                settingsTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Mostrar panel correspondiente
                document.querySelectorAll('.settings-panel').forEach(panel => {
                    panel.classList.remove('active');
                });
                
                document.getElementById(`${tabId}-panel`).classList.add('active');
            });
        });
        
        // Guardar configuración general
        document.getElementById('general-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Configuración general guardada correctamente.');
        });
        
        // Guardar configuración de seguridad
        document.getElementById('security-settings-form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Configuración de seguridad guardada correctamente.');
        });
    }

    // Inicializar event listeners
    function initEventListeners() {
        // Botón para agregar usuario
        document.getElementById('add-user-btn').addEventListener('click', function() {
            showModal('Agregar Nuevo Usuario', getUserForm());
            
            // Configurar el formulario del modal
            setTimeout(() => {
                const form = document.getElementById('user-form');
                const cancelBtn = document.getElementById('cancel-form');
                
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    alert('Usuario agregado correctamente.');
                    document.getElementById('modal-overlay').style.display = 'none';
                    // En una implementación real, aquí se enviarían los datos al servidor
                });
                
                cancelBtn.addEventListener('click', function() {
                    document.getElementById('modal-overlay').style.display = 'none';
                });
            }, 100);
        });
        
        // Botón para agregar paquete
        document.getElementById('add-package-btn').addEventListener('click', function() {
            showModal('Agregar Nuevo Paquete', getPackageForm());
            
            // Configurar el formulario del modal
            setTimeout(() => {
                const form = document.getElementById('package-form');
                const cancelBtn = document.getElementById('cancel-form');
                
                form.addEventListener('submit', function(e) {
                    e.preventDefault();
                    alert('Paquete agregado correctamente.');
                    document.getElementById('modal-overlay').style.display = 'none';
                    loadPackagesTable();
                });
                
                cancelBtn.addEventListener('click', function() {
                    document.getElementById('modal-overlay').style.display = 'none';
                });
            }, 100);
        });
        
        // Paginación de usuarios
        document.getElementById('prev-page').addEventListener('click', function() {
            if (currentUsersPage > 1) {
                loadUsersTable(currentUsersPage - 1);
            }
        });
        
        document.getElementById('next-page').addEventListener('click', function() {
            const totalPages = Math.ceil(sampleUsers.length / usersPerPage);
            if (currentUsersPage < totalPages) {
                loadUsersTable(currentUsersPage + 1);
            }
        });
        
        // Filtros de paquetes
        document.getElementById('status-filter').addEventListener('change', loadPackagesTable);
        document.getElementById('search-package').addEventListener('input', loadPackagesTable);
        
        // Rastrear paquete
        document.getElementById('track-btn').addEventListener('click', function() {
            const code = document.getElementById('tracking-code').value.trim();
            
            if (!code) {
                alert('Por favor ingrese un código de seguimiento.');
                return;
            }
            
            // Simular búsqueda
            const resultDiv = document.getElementById('tracking-result');
            
            // Encontrar paquete
            const pkg = samplePackages.find(p => p.code === code);
            
            if (pkg) {
                let statusText;
                switch(pkg.status) {
                    case 'transit': statusText = 'En tránsito'; break;
                    case 'delivered': statusText = 'Entregado'; break;
                    case 'review': statusText = 'En revisión'; break;
                    case 'pending': statusText = 'Pendiente'; break;
                    default: statusText = 'Desconocido';
                }
                
                resultDiv.innerHTML = `
                    <div class="tracking-details">
                        <h4>Información del paquete: ${pkg.code}</h4>
                        <div class="tracking-info-grid">
                            <div><strong>Usuario:</strong> ${pkg.user}</div>
                            <div><strong>Tipo de envío:</strong> ${pkg.type === 'aéreo' ? 'Aéreo' : 'Marítimo'}</div>
                            <div><strong>Estado:</strong> <span class="status-badge ${pkg.status === 'transit' ? 'status-transit' : pkg.status === 'delivered' ? 'status-delivered' : pkg.status === 'review' ? 'status-review' : 'status-pending'}">${statusText}</span></div>
                            <div><strong>Ubicación actual:</strong> ${pkg.location}</div>
                            <div><strong>Fecha de ingreso:</strong> ${pkg.entry}</div>
                            <div><strong>Fecha estimada de entrega:</strong> ${pkg.estimated}</div>
                        </div>
                    </div>
                `;
            } else {
                resultDiv.innerHTML = `
                    <div class="tracking-error">
                        <h4>Paquete no encontrado</h4>
                        <p>No se encontró ningún paquete con el código: ${code}</p>
                        <p>Verifique el código e intente nuevamente.</p>
                    </div>
                `;
            }
        });
        
        // Generar reporte
        document.getElementById('generate-report').addEventListener('click', function() {
            alert('Reporte generado correctamente. En una implementación real, se mostrarían gráficos con datos reales.');
        });
        
        // Delegación de eventos para acciones de la tabla de usuarios
        document.querySelector('#users-table tbody').addEventListener('click', function(e) {
            const target = e.target.closest('button');
            if (!target) return;
            
            const userId = parseInt(target.getAttribute('data-id'));
            
            if (target.classList.contains('btn-view')) {
                const user = sampleUsers.find(u => u.id === userId);
                showModal('Detalles del Usuario', `
                    <div class="user-details-modal">
                        <h4>${user.name}</h4>
                        <div class="details-grid">
                            <div><strong>ID:</strong> ${user.id}</div>
                            <div><strong>Email:</strong> ${user.email}</div>
                            <div><strong>Ciudad:</strong> ${user.city}</div>
                            <div><strong>Fecha de registro:</strong> ${user.registration}</div>
                            <div><strong>Estado:</strong> <span class="status-badge ${user.status === 'active' ? 'status-active' : 'status-blocked'}">${user.status === 'active' ? 'Activo' : 'Bloqueado'}</span></div>
                        </div>
                        <div class="modal-actions" style="margin-top: 20px;">
                            <button class="btn-primary" id="close-modal">Cerrar</button>
                        </div>
                    </div>
                `);
                
                setTimeout(() => {
                    document.getElementById('close-modal').addEventListener('click', function() {
                        document.getElementById('modal-overlay').style.display = 'none';
                    });
                }, 100);
            }
            
            if (target.classList.contains('btn-edit')) {
                showModal('Editar Usuario', getUserForm(userId));
                
                setTimeout(() => {
                    const form = document.getElementById('user-form');
                    const cancelBtn = document.getElementById('cancel-form');
                    const deleteBtn = document.getElementById('delete-user');
                    
                    form.addEventListener('submit', function(e) {
                        e.preventDefault();
                        alert('Cambios guardados correctamente.');
                        document.getElementById('modal-overlay').style.display = 'none';
                        loadUsersTable(currentUsersPage);
                    });
                    
                    cancelBtn.addEventListener('click', function() {
                        document.getElementById('modal-overlay').style.display = 'none';
                    });
                    
                    if (deleteBtn) {
                        deleteBtn.addEventListener('click', function() {
                            if (confirm('¿Está seguro de eliminar este usuario? Esta acción no se puede deshacer.')) {
                                alert('Usuario eliminado correctamente.');
                                document.getElementById('modal-overlay').style.display = 'none';
                                loadUsersTable(currentUsersPage);
                            }
                        });
                    }
                }, 100);
            }
            
            if (target.classList.contains('btn-block') || target.classList.contains('btn-activate')) {
                const currentStatus = target.getAttribute('data-status');
                const newStatus = currentStatus === 'active' ? 'blocked' : 'active';
                const action = currentStatus === 'active' ? 'bloquear' : 'activar';
                
                if (confirm(`¿Está seguro de ${action} este usuario?`)) {
                    alert(`Usuario ${action === 'bloquear' ? 'bloqueado' : 'activado'} correctamente.`);
                    // En una implementación real, aquí se actualizaría el estado en el servidor
                    loadUsersTable(currentUsersPage);
                }
            }
            
            if (target.classList.contains('btn-delete')) {
                if (confirm('¿Está seguro de eliminar este usuario? Esta acción no se puede deshacer.')) {
                    alert('Usuario eliminado correctamente.');
                    // En una implementación real, aquí se eliminaría el usuario del servidor
                    loadUsersTable(currentUsersPage);
                }
            }
        });
        
        // Delegación de eventos para acciones de la tabla de paquetes
        document.querySelector('#packages-table tbody').addEventListener('click', function(e) {
            const target = e.target.closest('button');
            if (!target) return;
            
            const packageCode = target.getAttribute('data-code');
            
            if (target.classList.contains('btn-view')) {
                const pkg = samplePackages.find(p => p.code === packageCode);
                let statusText;
                switch(pkg.status) {
                    case 'transit': statusText = 'En tránsito'; break;
                    case 'delivered': statusText = 'Entregado'; break;
                    case 'review': statusText = 'En revisión'; break;
                    case 'pending': statusText = 'Pendiente'; break;
                    default: statusText = 'Desconocido';
                }
                
                showModal('Historial del Paquete', `
                    <div class="package-history-modal">
                        <h4>${pkg.code} - ${pkg.user}</h4>
                        <div class="history-timeline">
                            <div class="history-event">
                                <div class="event-date">${pkg.entry}</div>
                                <div class="event-desc">Paquete registrado en el sistema</div>
                            </div>
                            <div class="history-event">
                                <div class="event-date">${pkg.entry}</div>
                                <div class="event-desc">En proceso de clasificación</div>
                            </div>
                            <div class="history-event">
                                <div class="event-date">${new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString('es-ES')}</div>
                                <div class="event-desc">En tránsito hacia ${pkg.location}</div>
                            </div>
                            <div class="history-event">
                                <div class="event-date">${pkg.estimated}</div>
                                <div class="event-desc">Entrega estimada</div>
                            </div>
                        </div>
                        <div class="modal-actions" style="margin-top: 20px;">
                            <button class="btn-primary" id="close-modal">Cerrar</button>
                        </div>
                    </div>
                `);
                
                setTimeout(() => {
                    document.getElementById('close-modal').addEventListener('click', function() {
                        document.getElementById('modal-overlay').style.display = 'none';
                    });
                }, 100);
            }
            
            if (target.classList.contains('btn-edit')) {
                showModal('Editar Paquete', getPackageForm(packageCode));
                
                setTimeout(() => {
                    const form = document.getElementById('package-form');
                    const cancelBtn = document.getElementById('cancel-form');
                    const deleteBtn = document.getElementById('delete-package');
                    
                    form.addEventListener('submit', function(e) {
                        e.preventDefault();
                        alert('Cambios guardados correctamente.');
                        document.getElementById('modal-overlay').style.display = 'none';
                        loadPackagesTable();
                    });
                    
                    cancelBtn.addEventListener('click', function() {
                        document.getElementById('modal-overlay').style.display = 'none';
                    });
                    
                    if (deleteBtn) {
                        deleteBtn.addEventListener('click', function() {
                            if (confirm('¿Está seguro de eliminar este paquete? Esta acción no se puede deshacer.')) {
                                alert('Paquete eliminado correctamente.');
                                document.getElementById('modal-overlay').style.display = 'none';
                                loadPackagesTable();
                            }
                        });
                    }
                }, 100);
            }
            
            if (target.classList.contains('btn-delete')) {
                if (confirm('¿Está seguro de eliminar este paquete? Esta acción no se puede deshacer.')) {
                    alert('Paquete eliminado correctamente.');
                    // En una implementación real, aquí se eliminaría el paquete del servidor
                    loadPackagesTable();
                }
            }
        });
    }
});
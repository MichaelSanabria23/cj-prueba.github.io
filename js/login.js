
        /**
         * CJ Courier - Sistema de Login
         * Script principal para funcionalidades de login
         */

        // Ejecutar cuando el DOM esté completamente cargado
        document.addEventListener('DOMContentLoaded', function() {
            // ============================================
            // ELEMENTOS DEL DOM
            // ============================================
            const loginForm = document.getElementById('loginForm');
            const loginBtn = document.getElementById('loginBtn');
            const registerBtn = document.getElementById('registerBtn');
            const registerModal = document.getElementById('registerModal');
            const loadingOverlay = document.getElementById('loadingOverlay');
            const closeModalBtn = document.querySelector('.close-modal');
            const cancelModalBtn = document.querySelector('.cancel-btn');
            
            // Elementos de validación
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const usernameError = document.getElementById('username-error');
            const passwordError = document.getElementById('password-error');
            const formError = document.getElementById('form-error');
            
            // ============================================
            // VARIABLES DE ESTADO
            // ============================================
            let isProcessing = false;
            let loginAttempts = 0;
            const MAX_ATTEMPTS = 5;
            
            // ============================================
            // INICIALIZACIÓN
            // ============================================
            initApp();
            
            function initApp() {
                setupEventListeners();
                setupButtonHoverEffect();
            }
            
            // ============================================
            // CONFIGURACIÓN DE EVENT LISTENERS
            // ============================================
            function setupEventListeners() {
                // Envío del formulario
                loginForm.addEventListener('submit', handleLoginSubmit);
                
                // Validación en tiempo real
                usernameInput.addEventListener('blur', validateUsername);
                passwordInput.addEventListener('blur', validatePassword);
                
                // Limpiar errores al escribir
                usernameInput.addEventListener('input', clearUsernameError);
                passwordInput.addEventListener('input', clearPasswordError);
                
                // Modal de registro
                registerBtn.addEventListener('click', openRegisterModal);
                closeModalBtn.addEventListener('click', closeRegisterModal);
                cancelModalBtn.addEventListener('click', closeRegisterModal);
                
                // Cerrar modal al hacer clic fuera
                registerModal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        closeRegisterModal();
                    }
                });
                
                // Cerrar modal con ESC
                document.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && registerModal.classList.contains('active')) {
                        closeRegisterModal();
                    }
                });
                
                // Manejo de tecla Enter en formulario
                loginForm.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter' && !isProcessing) {
                        handleLoginSubmit(e);
                    }
                });
            }
            
            // ============================================
            // EFECTO HOVER DEL BOTÓN
            // ============================================
            function setupButtonHoverEffect() {
                loginBtn.addEventListener('mouseenter', function() {
                    if (!isProcessing) {
                        this.style.transform = 'translateY(-3px)';
                        this.style.boxShadow = '0 6px 12px rgba(139, 17, 22, 0.3)';
                    }
                });
                
                loginBtn.addEventListener('mouseleave', function() {
                    if (!isProcessing) {
                        this.style.transform = 'translateY(0)';
                        this.style.boxShadow = 'none';
                    }
                });
            }
            
            // ============================================
            // MANEJO DEL FORMULARIO DE LOGIN
            // ============================================
            function handleLoginSubmit(e) {
                e.preventDefault();
                
                // Si ya está procesando, ignorar
                if (isProcessing) return;
                
                // Validar formulario
                if (!validateForm()) {
                    showFormError('Por favor, completa todos los campos requeridos');
                    return;
                }
                
                // Limpiar errores previos
                clearFormError();
                
                // Verificar intentos máximos
                if (loginAttempts >= MAX_ATTEMPTS) {
                    showFormError('Demasiados intentos fallidos. Por favor, espera 15 minutos.');
                    return;
                }
                
                // Iniciar proceso de login
                startLoginProcess();
            }
            
            // ============================================
            // VALIDACIONES
            // ============================================
            function validateForm() {
                const usernameValid = validateUsername();
                const passwordValid = validatePassword();
                
                return usernameValid && passwordValid;
            }
            
            function validateUsername() {
                const value = usernameInput.value.trim();
                
                if (!value) {
                    showError(usernameError, 'El usuario o email es requerido');
                    usernameInput.style.borderColor = 'var(--error)';
                    return false;
                }
                
                // Validación básica de email si parece ser email
                if (value.includes('@')) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        showError(usernameError, 'Por favor ingresa un email válido');
                        usernameInput.style.borderColor = 'var(--error)';
                        return false;
                    }
                }
                
                clearError(usernameError);
                usernameInput.style.borderColor = 'var(--light-gray)';
                return true;
            }
            
            function validatePassword() {
                const value = passwordInput.value.trim();
                
                if (!value) {
                    showError(passwordError, 'La contraseña es requerida');
                    passwordInput.style.borderColor = 'var(--error)';
                    return false;
                }
                
                if (value.length < 6) {
                    showError(passwordError, 'La contraseña debe tener al menos 6 caracteres');
                    passwordInput.style.borderColor = 'var(--error)';
                    return false;
                }
                
                clearError(passwordError);
                passwordInput.style.borderColor = 'var(--light-gray)';
                return true;
            }
            
            function clearUsernameError() {
                clearError(usernameError);
                usernameInput.style.borderColor = 'var(--light-gray)';
                clearFormError();
            }
            
            function clearPasswordError() {
                clearError(passwordError);
                passwordInput.style.borderColor = 'var(--light-gray)';
                clearFormError();
            }
            
            // ============================================
            // MANEJO DE ERRORES
            // ============================================
            function showError(element, message) {
                element.textContent = message;
                element.style.opacity = '1';
            }
            
            function clearError(element) {
                element.textContent = '';
                element.style.opacity = '0';
            }
            
            function showFormError(message) {
                formError.textContent = message;
                formError.classList.add('active');
                
                // Ocultar después de 5 segundos
                setTimeout(() => {
                    formError.classList.remove('active');
                }, 5000);
            }
            
            function clearFormError() {
                formError.classList.remove('active');
            }
            
            // ============================================
            // PROCESO DE LOGIN
            // ============================================
            function startLoginProcess() {
                // Cambiar estado
                isProcessing = true;
                loginAttempts++;
                
                // Actualizar botón
                updateLoginButton(true);
                
                // Mostrar overlay de carga
                showLoadingOverlay();
                
                // Simular petición al servidor
                simulateServerRequest()
                    .then(success => {
                        completeLoginProcess(success);
                    })
                    .catch(error => {
                        console.error('Error en login:', error);
                        completeLoginProcess(false);
                    });
            }
            
            function updateLoginButton(processing) {
                if (processing) {
                    loginBtn.classList.add('processing');
                    loginBtn.disabled = true;
                    loginBtn.innerHTML = `
                        <span class="btn-text">Procesando...</span>
                        <span class="btn-icon"><i class="fas fa-circle-notch fa-spin"></i></span>
                    `;
                } else {
                    loginBtn.classList.remove('processing');
                    loginBtn.disabled = false;
                    loginBtn.innerHTML = `
                        <span class="btn-text">Iniciar Sesión</span>
                        <span class="btn-icon"><i class="fas fa-sign-in-alt"></i></span>
                    `;
                }
            }
            
            // Simulación de petición al servidor
            function simulateServerRequest() {
                return new Promise((resolve, reject) => {
                    // Simular tiempo de respuesta del servidor (1.5 a 3 segundos)
                    const delay = Math.random() * 1500 + 1500;
                    
                    setTimeout(() => {
                        // Simular éxito o fallo aleatorio (80% éxito)
                        const success = Math.random() > 0.2;
                        
                        if (success) {
                            resolve(true);
                        } else {
                            reject(new Error('Credenciales incorrectas'));
                        }
                    }, delay);
                });
            }
            
            function completeLoginProcess(success) {
                // Ocultar overlay de carga
                hideLoadingOverlay();
                
                // Restaurar botón
                updateLoginButton(false);
                
                // Cambiar estado
                isProcessing = false;
                
                if (success) {
                    // Simulación de login exitoso
                    handleSuccessfulLogin();
                } else {
                    // Manejar fallo de login
                    handleFailedLogin();
                }
            }
            
            // ============================================
            // OVERLAY DE CARGA
            // ============================================
            function showLoadingOverlay() {
                loadingOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
            
            function hideLoadingOverlay() {
                loadingOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // ============================================
            // MANEJO DE LOGIN EXITOSO
            // ============================================
            function handleSuccessfulLogin() {
                // Actualizar botón con éxito
                loginBtn.style.background = 'linear-gradient(135deg, var(--success) 0%, #2E7D32 100%)';
                loginBtn.innerHTML = `
                    <span class="btn-text">¡Acceso Concedido!</span>
                    <span class="btn-icon"><i class="fas fa-check"></i></span>
                `;
                
                // Simular redirección después de 1.5 segundos
                setTimeout(() => {
                    // Restaurar botón para siguiente uso
                    loginBtn.style.background = 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)';
                    loginBtn.innerHTML = `
                        <span class="btn-text">Iniciar Sesión</span>
                        <span class="btn-icon"><i class="fas fa-sign-in-alt"></i></span>
                    `;
                    
                    // Limpiar formulario
                    loginForm.reset();
                    loginAttempts = 0;
                    
                    // Mostrar mensaje de éxito
                    alert('¡Login exitoso! Serás redirigido al dashboard.\n\n(En producción, esto redirigiría automáticamente a dashboard.html)');
                    
                }, 1500);
            }
            
            // ============================================
            // MANEJO DE LOGIN FALLIDO
            // ============================================
            function handleFailedLogin() {
                // Mostrar mensaje de error
                showFormError('Usuario o contraseña incorrectos. Intento ' + loginAttempts + ' de ' + MAX_ATTEMPTS);
                
                // Limpiar contraseña
                passwordInput.value = '';
                passwordInput.focus();
                
                // Efecto de shake en el formulario
                loginForm.style.animation = 'none';
                setTimeout(() => {
                    loginForm.style.animation = 'shake 0.5s ease';
                }, 10);
            }
            
            // ============================================
            // MODAL DE REGISTRO
            // ============================================
            function openRegisterModal(e) {
                e.preventDefault();
                registerModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
            
            function closeRegisterModal() {
                registerModal.classList.remove('active');
                document.body.style.overflow = '';
            }
            
            // ============================================
            // INICIALIZACIÓN ADICIONAL
            // ============================================
            
            // Focus automático en usuario al cargar
            window.addEventListener('load', function() {
                if (!usernameInput.value) {
                    setTimeout(() => {
                        usernameInput.focus();
                    }, 300);
                }
            });
            
            // Log para debugging
            console.log('CJ Courier Login System initialized successfully');
            
            // Añadir animación shake si no existe
            if (!document.getElementById('shake-style')) {
                const style = document.createElement('style');
                style.id = 'shake-style';
                style.textContent = `
                    @keyframes shake {
                        0%, 100% { transform: translateX(0); }
                        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                        20%, 40%, 60%, 80% { transform: translateX(5px); }
                    }
                `;
                document.head.appendChild(style);
            }
            
            // Añadir estilo para spinner de Font Awesome si no está presente
            if (!document.getElementById('fa-spin-fix')) {
                const style = document.createElement('style');
                style.id = 'fa-spin-fix';
                style.textContent = `
                    .fa-spin {
                        animation: fa-spin 2s infinite linear;
                    }
                    @keyframes fa-spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
            }
        });

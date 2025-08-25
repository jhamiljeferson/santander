/**
 * Módulo de Login
 * Gerencia a funcionalidade da página de login
 */

class LoginManager {
    constructor() {
        console.log('LoginManager: Inicializando...');
        this.authManager = null;
        this.init();
    }

    init() {
        console.log('LoginManager: Iniciando...');
        try {
            this.checkExistingAuth();
            this.setupEventListeners();
            this.initializeAuthManager();
            console.log('LoginManager: Inicialização concluída com sucesso');
        } catch (error) {
            console.error('LoginManager: Erro na inicialização:', error);
        }
    }

    checkExistingAuth() {
        console.log('LoginManager: Verificando autenticação existente...');
        const authStatus = localStorage.getItem('isAuthenticated');
        if (authStatus === 'true') {
            console.log('LoginManager: Usuário já autenticado, redirecionando...');
            this.redirectToDashboard();
        } else {
            console.log('LoginManager: Nenhuma autenticação encontrada');
        }
    }

    initializeAuthManager() {
        console.log('LoginManager: Inicializando AuthManager...');
        try {
            if (typeof AuthManager === 'undefined') {
                throw new Error('AuthManager não está definido');
            }
            this.authManager = new AuthManager();
            console.log('LoginManager: AuthManager inicializado com sucesso');
        } catch (error) {
            console.error('LoginManager: Erro ao inicializar AuthManager:', error);
            throw error;
        }
    }

    setupEventListeners() {
        console.log('LoginManager: Configurando event listeners...');
        try {
            const loginForm = document.getElementById('loginForm');
            const forgotPasswordBtn = document.getElementById('forgotPassword');
            const rememberMeCheckbox = document.getElementById('rememberMe');

            if (loginForm) {
                console.log('LoginManager: Formulário de login encontrado');
                loginForm.addEventListener('submit', (e) => this.handleLogin(e));
            } else {
                console.error('LoginManager: Formulário de login não encontrado');
            }

            if (forgotPasswordBtn) {
                forgotPasswordBtn.addEventListener('click', () => this.handleForgotPassword());
            }

            if (rememberMeCheckbox) {
                rememberMeCheckbox.addEventListener('change', (e) => this.handleRememberMe(e));
            }

            console.log('LoginManager: Event listeners configurados');
        } catch (error) {
            console.error('LoginManager: Erro ao configurar event listeners:', error);
        }
    }

    async handleLogin(event) {
        event.preventDefault();
        console.log('LoginManager: Iniciando processo de login...');
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        console.log('LoginManager: Dados do formulário:', { username, password: '***', rememberMe });
        
        try {
            // Validar campos
            if (!this.validateLoginFields(username, password)) {
                return;
            }

            // Desabilitar botão durante autenticação
            this.setLoginButtonState(false, 'Autenticando...');

            // Simular delay de autenticação
            console.log('LoginManager: Simulando delay de autenticação...');
            await this.simulateAuthDelay();

            // Tentar login
            console.log('LoginManager: Tentando autenticar...');
            const success = this.authManager.login(username, password);
            
            if (success) {
                console.log('LoginManager: Login bem-sucedido');
                
                // Salvar preferência "lembrar-me"
                if (rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                    localStorage.setItem('lastUsername', username);
                } else {
                    localStorage.removeItem('rememberMe');
                    localStorage.removeItem('lastUsername');
                }

                // Verificar se Utils está disponível
                if (window.Utils && window.Utils.showToast) {
                    window.Utils.showToast('Login realizado com sucesso!', 'success');
                } else {
                    console.log('LoginManager: Utils.showToast não disponível, usando alert');
                    alert('Login realizado com sucesso!');
                }
                
                this.redirectToDashboard();
            } else {
                console.log('LoginManager: Login falhou - credenciais inválidas');
                if (window.Utils && window.Utils.showToast) {
                    window.Utils.showToast('Credenciais inválidas. Tente novamente.', 'error');
                } else {
                    alert('Credenciais inválidas. Tente novamente.');
                }
                this.setLoginButtonState(true, 'Entrar no Sistema');
            }

        } catch (error) {
            console.error('LoginManager: Erro durante login:', error);
            if (window.Utils && window.Utils.showToast) {
                window.Utils.showToast('Erro durante autenticação. Tente novamente.', 'error');
            } else {
                alert('Erro durante autenticação. Tente novamente.');
            }
            this.setLoginButtonState(true, 'Entrar no Sistema');
        }
    }

    validateLoginFields(username, password) {
        console.log('LoginManager: Validando campos...');
        const errors = [];

        if (!username) {
            errors.push('Usuário é obrigatório');
        }

        if (!password) {
            errors.push('Senha é obrigatória');
        }

        if (password.length < 3) {
            errors.push('Senha deve ter pelo menos 3 caracteres');
        }

        if (errors.length > 0) {
            console.log('LoginManager: Erros de validação:', errors);
            if (window.Utils && window.Utils.showToast) {
                window.Utils.showToast(errors.join('. '), 'warning');
            } else {
                alert(errors.join('. '));
            }
            return false;
        }

        console.log('LoginManager: Validação passou');
        return true;
    }

    setLoginButtonState(enabled, text) {
        console.log('LoginManager: Alterando estado do botão:', { enabled, text });
        const loginButton = document.getElementById('loginButton');
        if (loginButton) {
            loginButton.disabled = !enabled;
            loginButton.textContent = text;
            
            if (!enabled) {
                loginButton.classList.add('opacity-50', 'cursor-not-allowed');
            } else {
                loginButton.classList.remove('opacity-50', 'cursor-not-allowed');
            }
        } else {
            console.error('LoginManager: Botão de login não encontrado');
        }
    }

    async simulateAuthDelay() {
        console.log('LoginManager: Iniciando delay de autenticação...');
        // Simular delay de rede (em produção seria uma chamada real para API)
        return new Promise(resolve => {
            setTimeout(() => {
                console.log('LoginManager: Delay de autenticação concluído');
                resolve();
            }, 1000);
        });
    }

    handleForgotPassword() {
        console.log('LoginManager: Esqueci a senha clicado');
        if (window.Utils && window.Utils.showToast) {
            window.Utils.showToast('Funcionalidade de recuperação de senha em desenvolvimento', 'info');
        } else {
            alert('Funcionalidade de recuperação de senha em desenvolvimento');
        }
    }

    handleRememberMe(event) {
        const isChecked = event.target.checked;
        console.log('LoginManager: Lembrar-me alterado:', isChecked);
        
        if (isChecked) {
            // Preencher usuário se disponível
            const lastUsername = localStorage.getItem('lastUsername');
            if (lastUsername) {
                document.getElementById('username').value = lastUsername;
            }
        }
    }

    redirectToDashboard() {
        console.log('LoginManager: Redirecionando para dashboard...');
        // Pequeno delay para mostrar o toast
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 500);
    }
}

// Inicializar quando o DOM estiver pronto
console.log('LoginManager: Script carregado, aguardando DOM...');
// A inicialização agora é feita pelo script principal em login.html
console.log('LoginManager: Classe disponível para uso externo');

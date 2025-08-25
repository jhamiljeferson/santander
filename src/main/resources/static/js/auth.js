/**
 * Módulo de Autenticação e Sessão
 * Gerencia o estado de autenticação do usuário
 */

class AuthManager {
    constructor() {
        console.log('AuthManager: Inicializando...');
        this.isAuthenticated = false;
        this.currentUser = null;
        this.init();
    }

    init() {
        console.log('AuthManager: Iniciando...');
        try {
            this.checkAuthStatus();
            this.setupEventListeners();
            console.log('AuthManager: Inicialização concluída com sucesso');
        } catch (error) {
            console.error('AuthManager: Erro na inicialização:', error);
        }
    }

    checkAuthStatus() {
        console.log('AuthManager: Verificando status de autenticação...');
        try {
            const authStatus = localStorage.getItem('isAuthenticated');
            const user = localStorage.getItem('currentUser');
            
            console.log('AuthManager: Status do localStorage:', { authStatus, user });
            
            if (authStatus === 'true' && user) {
                this.isAuthenticated = true;
                this.currentUser = user;
                console.log('AuthManager: Usuário autenticado:', user);
                this.updateUI();
            } else {
                console.log('AuthManager: Nenhum usuário autenticado encontrado');
                // Não redirecionar automaticamente na página de login
                if (window.location.pathname.includes('login.html')) {
                    console.log('AuthManager: Na página de login, não redirecionando');
                    return;
                }
                this.redirectToLogin();
            }
        } catch (error) {
            console.error('AuthManager: Erro ao verificar status:', error);
        }
    }

    login(username, password) {
        console.log('AuthManager: Tentando login para usuário:', username);
        
        if (!username || !password) {
            console.error('AuthManager: Usuário ou senha vazios');
            throw new Error('Usuário e senha são obrigatórios');
        }

        try {
            // Simular autenticação (em produção, seria uma chamada para API)
            if (username && password) {
                console.log('AuthManager: Autenticação bem-sucedida');
                this.isAuthenticated = true;
                this.currentUser = username;
                
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('currentUser', username);
                
                console.log('AuthManager: Estado atualizado e salvo no localStorage');
                this.updateUI();
                return true;
            } else {
                console.log('AuthManager: Autenticação falhou - credenciais inválidas');
                return false;
            }
        } catch (error) {
            console.error('AuthManager: Erro durante login:', error);
            throw error;
        }
    }

    logout() {
        console.log('AuthManager: Fazendo logout...');
        try {
            this.isAuthenticated = false;
            this.currentUser = null;
            
            localStorage.removeItem('isAuthenticated');
            localStorage.removeItem('currentUser');
            
            console.log('AuthManager: Estado limpo e localStorage limpo');
            this.redirectToLogin();
        } catch (error) {
            console.error('AuthManager: Erro durante logout:', error);
        }
    }

    updateUI() {
        console.log('AuthManager: Atualizando UI...');
        try {
            const userElements = document.querySelectorAll('[id*="user"]');
            const userInitialElements = document.querySelectorAll('[id*="userInitial"]');
            
            console.log('AuthManager: Elementos de usuário encontrados:', userElements.length);
            console.log('AuthManager: Elementos de inicial encontrados:', userInitialElements.length);
            
            userElements.forEach(element => {
                if (element.id === 'userName' || element.id === 'welcomeUser') {
                    element.textContent = this.currentUser;
                    console.log('AuthManager: Atualizado elemento:', element.id, 'com valor:', this.currentUser);
                }
            });
            
            userInitialElements.forEach(element => {
                if (element.id === 'userInitial') {
                    element.textContent = this.currentUser.charAt(0).toUpperCase();
                    console.log('AuthManager: Atualizado elemento:', element.id, 'com valor:', this.currentUser.charAt(0).toUpperCase());
                }
            });
            
            console.log('AuthManager: UI atualizada com sucesso');
        } catch (error) {
            console.error('AuthManager: Erro ao atualizar UI:', error);
        }
    }

    redirectToLogin() {
        console.log('AuthManager: Redirecionando para login...');
        if (window.location.pathname !== '/login.html' && !window.location.pathname.includes('login.html')) {
            console.log('AuthManager: Mudando para login.html');
            window.location.href = 'login.html';
        } else {
            console.log('AuthManager: Já na página de login');
        }
    }

    setupEventListeners() {
        console.log('AuthManager: Configurando event listeners...');
        try {
            const logoutButtons = document.querySelectorAll('[onclick*="logout"]');
            console.log('AuthManager: Botões de logout encontrados:', logoutButtons.length);
            
            logoutButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    console.log('AuthManager: Botão de logout clicado');
                    this.logout();
                });
            });
            
            console.log('AuthManager: Event listeners configurados');
        } catch (error) {
            console.error('AuthManager: Erro ao configurar event listeners:', error);
        }
    }

    requireAuth() {
        console.log('AuthManager: Verificando se autenticação é necessária...');
        if (!this.isAuthenticated) {
            console.log('AuthManager: Usuário não autenticado, redirecionando...');
            this.redirectToLogin();
            return false;
        }
        console.log('AuthManager: Usuário autenticado');
        return true;
    }

    getCurrentUser() {
        return this.currentUser;
    }
}

// Exportar para uso global
console.log('AuthManager: Script carregado, exportando classe...');
window.AuthManager = AuthManager;
console.log('AuthManager: Classe exportada para window.AuthManager');

/**
 * Módulo de Navegação
 * Gerencia a sidebar e navegação comum entre páginas
 */

class NavigationManager {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.init();
    }

    init() {
        this.renderSidebar();
        this.setupNavigation();
        this.highlightCurrentPage();
    }

    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('dashboard')) return 'dashboard';
        if (path.includes('clientes')) return 'clientes';
        if (path.includes('analises')) return 'analises';
        if (path.includes('configuracoes')) return 'configuracoes';
        return 'dashboard';
    }

    renderSidebar() {
        const sidebar = document.querySelector('aside');
        if (!sidebar) return;

        sidebar.innerHTML = `
            <div class="mb-8">
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <span class="text-xl font-bold text-red-600">S</span>
                    </div>
                    <div>
                        <h1 class="text-xl font-bold">FinSight</h1>
                        <p class="text-xs text-red-200">Santander</p>
                    </div>
                </div>
            </div>

            <nav class="flex flex-col gap-2">
                <a href="dashboard.html" class="nav-link" data-page="dashboard">
                    <span>📊</span>
                    <span>Dashboard</span>
                </a>
                <a href="clientes.html" class="nav-link" data-page="clientes">
                    <span>👥</span>
                    <span>Clientes</span>
                </a>
                <a href="analises.html" class="nav-link" data-page="analises">
                    <span>🔍</span>
                    <span>Análises</span>
                </a>
                <a href="configuracoes.html" class="nav-link" data-page="configuracoes">
                    <span>⚙️</span>
                    <span>Configurações</span>
                </a>
                <div class="border-t border-red-600 my-4"></div>
                <button class="logout-btn flex items-center space-x-3 p-3 hover:bg-red-700 rounded-lg transition-colors text-red-200 w-full text-left">
                    <span>🚪</span>
                    <span>Sair</span>
                </button>
            </nav>

            <div class="mt-auto pt-4 border-t border-red-600">
                <div class="text-center">
                    <div class="w-12 h-12 bg-red-600 rounded-full mx-auto mb-2 flex items-center justify-center">
                        <span class="text-white font-semibold" id="userInitial">U</span>
                    </div>
                    <p class="text-sm font-medium" id="userName">Usuário</p>
                    <p class="text-xs text-red-200">Gerente de Relacionamento</p>
                </div>
            </div>
        `;
    }

    setupNavigation() {
        // Os estilos CSS foram movidos para style.css

        // Event listeners para navegação
        document.addEventListener('click', (e) => {
            if (e.target.closest('.nav-link')) {
                const link = e.target.closest('.nav-link');
                const page = link.dataset.page;
                this.navigateToPage(page);
            }
            
            if (e.target.closest('.logout-btn')) {
                if (window.authManager) {
                    window.authManager.logout();
                }
            }
        });
    }

    highlightCurrentPage() {
        const currentLink = document.querySelector(`[data-page="${this.currentPage}"]`);
        if (currentLink) {
            currentLink.classList.add('active');
        }
    }

    navigateToPage(page) {
        // Navegação programática se necessário
        console.log(`Navegando para: ${page}`);
    }
}

// Exportar para uso global
window.NavigationManager = NavigationManager;

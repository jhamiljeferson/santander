/**
 * Módulo do Dashboard
 * Gerencia a funcionalidade da página principal do sistema
 * Usa dados centralizados do DataManager
 */

class DashboardManager {
    constructor() {
        console.log('DashboardManager: Inicializando...');
        this.authManager = null;
        this.navigationManager = null;
        this.dataManager = null;
        this.charts = {};
        this.init();
    }

    init() {
        console.log('DashboardManager: Iniciando inicialização...');
        try {
            this.initializeManagers();
            this.renderDashboard();
            this.initializeCharts();
            this.setupEventListeners();
            console.log('DashboardManager: Inicialização concluída com sucesso');
        } catch (error) {
            console.error('DashboardManager: Erro na inicialização:', error);
        }
    }

    initializeManagers() {
        console.log('DashboardManager: Inicializando gerenciadores...');
        try {
            this.authManager = new AuthManager();
            this.navigationManager = new NavigationManager();
            this.dataManager = new DataManager();
            console.log('DashboardManager: Gerenciadores inicializados com sucesso');
        } catch (error) {
            console.error('DashboardManager: Erro ao inicializar gerenciadores:', error);
            throw error;
        }
    }

    renderDashboard() {
        console.log('DashboardManager: Renderizando dashboard...');
        try {
            this.renderSummaryCards();
            this.renderQuickActions();
            this.renderRecentAlerts();
            this.renderEstatisticas();
            console.log('DashboardManager: Dashboard renderizado com sucesso');
        } catch (error) {
            console.error('DashboardManager: Erro ao renderizar dashboard:', error);
        }
    }

    renderSummaryCards() {
        const container = document.getElementById('summaryCards');
        if (!container) {
            console.warn('DashboardManager: Container de cards não encontrado');
            return;
        }

        const dashboardData = this.dataManager.getDashboardData();
        console.log('DashboardManager: Dados do dashboard obtidos:', dashboardData);
        
        const cards = [
            {
                title: 'Total de Clientes',
                value: this.dataManager.formatNumber(dashboardData.totalClientes),
                change: '+12%',
                changeType: 'positive',
                icon: '👥',
                borderColor: 'border-blue-500',
                bgColor: 'bg-blue-100',
                detail: `${dashboardData.clientesAtivos} ativos`
            },
            {
                title: 'Score Médio',
                value: dashboardData.scoreMedio,
                change: '+5%',
                changeType: 'positive',
                icon: '📈',
                borderColor: 'border-green-500',
                bgColor: 'bg-green-100',
                detail: 'Base: 8 clientes'
            },
            {
                title: '% Inadimplência',
                value: dashboardData.inadimplencia + '%',
                change: '-0.2%',
                changeType: 'negative',
                icon: '⚠️',
                borderColor: 'border-yellow-500',
                bgColor: 'bg-yellow-100',
                detail: `${dashboardData.inadimplentes || 0} clientes`
            },
            {
                title: 'Análises Pendentes',
                value: dashboardData.analisesPendentes,
                change: '+8',
                changeType: 'neutral',
                icon: '📋',
                borderColor: 'border-purple-500',
                bgColor: 'bg-purple-100',
                detail: `${dashboardData.analisesConcluidas} concluídas`
            }
        ];

        container.innerHTML = cards.map(card => this.createSummaryCard(card)).join('');
        console.log('DashboardManager: Cards de resumo renderizados');
    }

    createSummaryCard(card) {
        const changeColor = card.changeType === 'positive' ? 'text-green-600' : 
                           card.changeType === 'negative' ? 'text-red-600' : 'text-orange-600';

        return `
            <div class="bg-white p-6 rounded-lg shadow-md border-l-4 ${card.borderColor}">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm text-gray-600">${card.title}</p>
                        <p class="text-3xl font-bold text-gray-800">${card.value}</p>
                        <p class="text-xs text-gray-500 mt-1">${card.detail}</p>
                    </div>
                    <div class="w-12 h-12 ${card.bgColor} rounded-full flex items-center justify-center">
                        <span class="text-2xl">${card.icon}</span>
                    </div>
                </div>
                <div class="mt-4">
                    <span class="${changeColor} text-sm font-medium">${card.change}</span>
                    <span class="text-gray-500 text-sm">vs mês anterior</span>
                </div>
            </div>
        `;
    }

    renderQuickActions() {
        const container = document.getElementById('quickActions');
        if (!container) {
            console.warn('DashboardManager: Container de ações rápidas não encontrado');
            return;
        }

        const actions = [
            {
                title: 'Novo Cliente',
                description: 'Cadastrar novo cliente PJ',
                icon: '👥',
                color: 'bg-blue-500',
                action: () => window.location.href = 'clientes.html'
            },
            {
                title: 'Nova Análise',
                description: 'Iniciar análise de crédito',
                icon: '🔍',
                color: 'bg-green-500',
                action: () => window.location.href = 'analises.html'
            },
            {
                title: 'Relatórios',
                description: 'Gerar relatórios',
                icon: '📊',
                color: 'bg-purple-500',
                action: () => this.gerarRelatorio()
            }
        ];

        container.innerHTML = actions.map(action => `
            <button onclick="window.dashboardManager.executeAction('${action.title}')" 
                    class="p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 ${action.color} text-white text-center">
                <div class="text-3xl mb-2">${action.icon}</div>
                <h4 class="font-semibold mb-1">${action.title}</h4>
                <p class="text-sm opacity-90">${action.description}</p>
            </button>
        `).join('');

        console.log('DashboardManager: Ações rápidas renderizadas');
    }

    renderRecentAlerts() {
        const container = document.getElementById('recentAlerts');
        if (!container) {
            console.warn('DashboardManager: Container de alertas não encontrado');
            return;
        }

        const notificacoes = this.dataManager.getNotificacoes();
        const alertas = notificacoes.filter(n => !n.lida).slice(0, 5);

        if (alertas.length === 0) {
            container.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <div class="text-4xl mb-2">✅</div>
                    <p>Nenhum alerta pendente</p>
                </div>
            `;
            return;
        }

        container.innerHTML = alertas.map(alerta => `
            <div class="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-sm border-l-4 ${
                alerta.tipo === 'ALERTA' ? 'border-red-500' : 
                alerta.tipo === 'AVISO' ? 'border-yellow-500' : 'border-blue-500'
            }">
                <div class="flex-shrink-0">
                    <span class="text-lg">${
                        alerta.tipo === 'ALERTA' ? '🚨' : 
                        alerta.tipo === 'AVISO' ? '⚠️' : 'ℹ️'
                    }</span>
                </div>
                <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900">${alerta.titulo}</p>
                    <p class="text-sm text-gray-600">${alerta.mensagem}</p>
                    <p class="text-xs text-gray-500 mt-1">${this.dataManager.formatDate(alerta.data)}</p>
                </div>
                <div class="flex-shrink-0">
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        alerta.prioridade === 'ALTA' ? 'bg-red-100 text-red-800' : 
                        alerta.prioridade === 'MEDIA' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                    }">
                        ${alerta.prioridade}
                    </span>
                </div>
            </div>
        `).join('');

        console.log('DashboardManager: Alertas recentes renderizados');
    }

    renderEstatisticas() {
        console.log('DashboardManager: Renderizando estatísticas detalhadas...');
        
        // Obter dados mock do DataManager
        const estatisticasSetor = this.dataManager.getEstatisticasPorSetor();
        const estatisticasRegiao = this.dataManager.getEstatisticasPorRegiao();
        
        console.log('DashboardManager: Estatísticas por setor obtidas:', estatisticasSetor);
        console.log('DashboardManager: Estatísticas por região obtidas:', estatisticasRegiao);

        // Renderizar estatísticas por setor
        const setorContainer = document.getElementById('estatisticasSetor');
        if (setorContainer) {
            const setoresHTML = Object.entries(estatisticasSetor)
                .filter(([setor, stats]) => stats.totalClientes > 0) // Mostrar apenas setores com clientes
                .map(([setor, stats]) => `
                    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                        <div class="flex justify-between items-start mb-2">
                            <h5 class="font-semibold text-gray-800">${setor}</h5>
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                ${stats.totalClientes} clientes
                            </span>
                        </div>
                        <div class="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span class="text-gray-600">Score Médio:</span>
                                <span class="font-medium text-gray-800 ml-1">${stats.scoreMedio}</span>
                            </div>
                            <div>
                                <span class="text-gray-600">Análises:</span>
                                <span class="font-medium text-gray-800 ml-1">${stats.analises}</span>
                            </div>
                        </div>
                        <div class="mt-2">
                            <span class="text-gray-600 text-sm">Faturamento Total:</span>
                            <span class="font-semibold text-green-600 ml-1">${this.dataManager.formatCurrency(stats.faturamentoTotal)}</span>
                        </div>
                    </div>
                `).join('');
            
            setorContainer.innerHTML = setoresHTML || `
                <div class="text-center py-8 text-gray-500">
                    <div class="text-4xl mb-2">📊</div>
                    <p>Nenhuma estatística disponível</p>
                </div>
            `;
            
            console.log('DashboardManager: Estatísticas por setor renderizadas');
        }

        // Renderizar estatísticas por região
        const regiaoContainer = document.getElementById('estatisticasRegiao');
        if (regiaoContainer) {
            const regioesHTML = Object.entries(estatisticasRegiao)
                .filter(([regiao, stats]) => stats.totalClientes > 0) // Mostrar apenas regiões com clientes
                .map(([regiao, stats]) => `
                    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-500">
                        <div class="flex justify-between items-start mb-2">
                            <h5 class="font-semibold text-gray-800">${regiao}</h5>
                            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                ${stats.totalClientes} clientes
                            </span>
                        </div>
                        <div class="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span class="text-gray-600">Score Médio:</span>
                                <span class="font-medium text-gray-800 ml-1">${stats.scoreMedio}</span>
                            </div>
                            <div>
                                <span class="text-gray-600">Análises:</span>
                                <span class="font-medium text-gray-800 ml-1">${stats.analises}</span>
                            </div>
                        </div>
                        <div class="mt-2">
                            <span class="text-gray-600 text-sm">Faturamento Total:</span>
                            <span class="font-semibold text-green-600 ml-1">${this.dataManager.formatCurrency(stats.faturamentoTotal)}</span>
                        </div>
                    </div>
                `).join('');
            
            regiaoContainer.innerHTML = regioesHTML || `
                <div class="text-center py-8 text-gray-500">
                    <div class="text-4xl mb-2">🌍</div>
                    <p>Nenhuma estatística disponível</p>
                </div>
            `;
            
            console.log('DashboardManager: Estatísticas por região renderizadas');
        }
    }

    /**
     * Inicializa os gráficos do dashboard
     */
    initializeCharts() {
        console.log('DashboardManager: Inicializando gráficos...');
        try {
            this.initializeFaturamentoChart();
            this.initializePerfilChart();
            console.log('DashboardManager: Gráficos inicializados com sucesso');
        } catch (error) {
            console.error('DashboardManager: Erro ao inicializar gráficos:', error);
        }
    }

    /**
     * Inicializa o gráfico de faturamento
     */
    initializeFaturamentoChart() {
        const ctx = document.getElementById('faturamentoChart');
        if (!ctx) {
            console.warn('DashboardManager: Canvas do gráfico de faturamento não encontrado');
            return;
        }

        const estatisticasSetor = this.dataManager.getEstatisticasPorSetor();
        const labels = Object.keys(estatisticasSetor);
        const data = labels.map(setor => estatisticasSetor[setor].faturamentoTotal / 1000000); // Em milhões

        this.charts.faturamento = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: [
                        '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
                        '#06B6D4', '#84CC16', '#F97316'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': R$ ' + context.parsed.toFixed(1) + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    /**
     * Inicializa o gráfico de perfil
     */
    initializePerfilChart() {
        const ctx = document.getElementById('perfilChart');
        if (!ctx) {
            console.warn('DashboardManager: Canvas do gráfico de perfil não encontrado');
            return;
        }

        const clientes = this.dataManager.getClientes();
        const perfis = {};
        clientes.forEach(cliente => {
            perfis[cliente.perfil] = (perfis[cliente.perfil] || 0) + 1;
        });

        const labels = Object.keys(perfis);
        const data = Object.values(perfis);

        this.charts.perfil = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Quantidade de Clientes',
                    data: data,
                    backgroundColor: '#DC2626',
                    borderColor: '#991B1B',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.parsed.y + ' clientes';
                            }
                        }
                    }
                }
            }
        });
    }

    setupEventListeners() {
        console.log('DashboardManager: Configurando event listeners...');
        try {
            // Event listeners específicos do dashboard
            const refreshBtn = document.getElementById('refreshDashboard');
            if (refreshBtn) {
                refreshBtn.addEventListener('click', () => this.refreshDashboard());
            }

            console.log('DashboardManager: Event listeners configurados');
        } catch (error) {
            console.error('DashboardManager: Erro ao configurar event listeners:', error);
        }
    }

    refreshDashboard() {
        console.log('DashboardManager: Atualizando dashboard...');
        try {
            this.renderDashboard();
            this.initializeCharts();
            console.log('DashboardManager: Dashboard atualizado com sucesso');
        } catch (error) {
            console.error('DashboardManager: Erro ao atualizar dashboard:', error);
        }
    }

    executeAction(actionName) {
        console.log('DashboardManager: Executando ação:', actionName);
        try {
            switch (actionName) {
                case 'Novo Cliente':
                    window.location.href = 'clientes.html';
                    break;
                case 'Nova Análise':
                    window.location.href = 'analises.html';
                    break;
                case 'Relatórios':
                    this.gerarRelatorio();
                    break;
                default:
                    console.log('DashboardManager: Ação não reconhecida:', actionName);
            }
        } catch (error) {
            console.error('DashboardManager: Erro ao executar ação:', error);
        }
    }

    gerarRelatorio() {
        console.log('DashboardManager: Gerando relatório...');
        try {
            const relatorios = this.dataManager.getRelatorios();
            const metricas = this.dataManager.getMetricas();
            
            const relatorio = {
                data: new Date().toISOString(),
                dashboard: this.dataManager.getDashboardData(),
                relatorios: relatorios,
                metricas: metricas
            };

            // Criar e baixar relatório
            const dataStr = JSON.stringify(relatorio, null, 2);
            const dataBlob = new Blob([dataStr], {type: 'application/json'});
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `relatorio-dashboard-${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            URL.revokeObjectURL(url);

            console.log('DashboardManager: Relatório gerado com sucesso');
        } catch (error) {
            console.error('DashboardManager: Erro ao gerar relatório:', error);
        }
    }
}

// Exportar para uso global
console.log('DashboardManager: Exportando classe para window...');
window.DashboardManager = DashboardManager;
console.log('DashboardManager: Classe exportada para window.DashboardManager');

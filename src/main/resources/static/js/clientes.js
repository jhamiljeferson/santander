/**
 * Módulo de Gestão de Clientes
 * Gerencia a funcionalidade da página de clientes PJ
 * Usa dados centralizados do DataManager
 */

class ClientesManager {
    constructor() {
        console.log('ClientesManager: Inicializando...');
        this.authManager = null;
        this.navigationManager = null;
        this.dataManager = null;
        this.clientes = [];
        this.filtros = {};
        this.init();
    }

    init() {
        console.log('ClientesManager: Iniciando inicialização...');
        try {
            this.initializeManagers();
            this.loadClientes();
            this.renderClientes();
            this.renderOverviewCards();
            this.setupEventListeners();
            console.log('ClientesManager: Inicialização concluída com sucesso');
        } catch (error) {
            console.error('ClientesManager: Erro na inicialização:', error);
        }
    }

    initializeManagers() {
        console.log('ClientesManager: Inicializando gerenciadores...');
        try {
            this.authManager = new AuthManager();
            this.navigationManager = new NavigationManager();
            this.dataManager = new DataManager();
            console.log('ClientesManager: Gerenciadores inicializados com sucesso');
        } catch (error) {
            console.error('ClientesManager: Erro ao inicializar gerenciadores:', error);
            throw error;
        }
    }

    loadClientes() {
        console.log('ClientesManager: Carregando clientes...');
        try {
            this.clientes = this.dataManager.getClientes();
            console.log('ClientesManager: Clientes carregados:', this.clientes.length);
        } catch (error) {
            console.error('ClientesManager: Erro ao carregar clientes:', error);
            this.clientes = [];
        }
    }

    renderClientes() {
        console.log('ClientesManager: Renderizando clientes...');
        try {
            const container = document.getElementById('clientesContainer');
            if (!container) {
                console.warn('ClientesManager: Container de clientes não encontrado');
                return;
            }

            const clientesFiltrados = this.aplicarFiltros();
            console.log('ClientesManager: Clientes filtrados:', clientesFiltrados.length);

            if (clientesFiltrados.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full text-center py-12">
                        <div class="text-6xl mb-4">🔍</div>
                        <h3 class="text-lg font-medium text-gray-900 mb-2">Nenhum cliente encontrado</h3>
                        <p class="text-gray-500">Tente ajustar os filtros ou adicionar um novo cliente.</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = clientesFiltrados.map(cliente => this.createClienteCard(cliente)).join('');
            console.log('ClientesManager: Clientes renderizados com sucesso');
        } catch (error) {
            console.error('ClientesManager: Erro ao renderizar clientes:', error);
        }
    }

    createClienteCard(cliente) {
        const scoreColors = this.dataManager.getScoreColor(cliente.score);
        const statusColors = this.dataManager.getStatusColor(cliente.status);
        
        return `
            <div class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div class="flex justify-between items-start mb-4">
                    <div class="flex-1">
                        <h3 class="text-lg font-semibold text-gray-900 mb-1">${cliente.nome}</h3>
                        <p class="text-sm text-gray-600 mb-2">CNPJ: ${cliente.cnpj}</p>
                        <div class="flex items-center space-x-4 text-sm text-gray-600">
                            <span><strong>Setor:</strong> ${cliente.setor}</span>
                            <span><strong>Região:</strong> ${cliente.regiao}</span>
                        </div>
                    </div>
                    <div class="flex flex-col items-end space-y-2">
                        <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${scoreColors.bg} ${scoreColors.text}">
                            Score: ${cliente.score}
                        </span>
                        <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}">
                            ${cliente.status}
                        </span>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                        <span class="font-medium text-gray-700">Perfil:</span>
                        <span class="text-gray-600 ml-1">${cliente.perfil}</span>
                    </div>
                    <div>
                        <span class="font-medium text-gray-700">Gerente:</span>
                        <span class="text-gray-600 ml-1">${cliente.gerente}</span>
                    </div>
                    <div>
                        <span class="font-medium text-gray-700">Faturamento:</span>
                        <span class="text-gray-600 ml-1">${this.dataManager.formatCurrency(cliente.faturamento)}</span>
                    </div>
                    <div>
                        <span class="font-medium text-gray-700">Funcionários:</span>
                        <span class="text-gray-600 ml-1">${this.dataManager.formatNumber(cliente.funcionarios)}</span>
                    </div>
                </div>

                <div class="border-t pt-4">
                    <div class="flex justify-between items-center mb-3">
                        <span class="text-sm font-medium text-gray-700">Limite de Crédito</span>
                        <span class="text-sm text-gray-600">${this.dataManager.formatCurrency(cliente.limiteCredito)}</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-600 h-2 rounded-full" style="width: ${(cliente.utilizacaoCredito / cliente.limiteCredito * 100)}%"></div>
                    </div>
                    <div class="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Utilizado: ${this.dataManager.formatCurrency(cliente.utilizacaoCredito)}</span>
                        <span>Disponível: ${this.dataManager.formatCurrency(cliente.limiteCredito - cliente.utilizacaoCredito)}</span>
                    </div>
                </div>

                <div class="flex gap-2 mt-4">
                    <button onclick="console.log('Botão Ver Detalhes clicado para cliente:', ${cliente.id}); window.clientesManager.verCliente(${cliente.id})" 
                            class="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                        👁️ Ver Detalhes
                    </button>
                    <button onclick="window.clientesManager.editarCliente(${cliente.id})" 
                            class="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">
                        ✏️ Editar
                    </button>
                </div>

                ${cliente.inadimplencia ? `
                    <div class="mt-3 p-2 bg-red-50 border border-red-200 rounded-lg">
                        <div class="flex items-center text-red-800 text-sm">
                            <span class="mr-2">🚨</span>
                            <span>Cliente com inadimplência</span>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    renderOverviewCards() {
        console.log('ClientesManager: Renderizando cards de overview...');
        try {
            const container = document.getElementById('overviewCards');
            if (!container) {
                console.warn('ClientesManager: Container de overview não encontrado');
                return;
            }

            const dashboardData = this.dataManager.getDashboardData();
            const estatisticasSetor = this.dataManager.getEstatisticasPorSetor();
            const estatisticasRegiao = this.dataManager.getEstatisticasPorRegiao();

            const cards = [
                {
                    title: 'Total de Clientes',
                    value: dashboardData.totalClientes,
                    icon: '👥',
                    color: 'blue',
                    detail: 'Ativos no sistema'
                },
                {
                    title: 'Score Médio',
                    value: dashboardData.scoreMedio,
                    icon: '📈',
                    color: 'green',
                    detail: 'Base: 8 clientes'
                },
                {
                    title: 'Faturamento Total',
                    value: this.dataManager.formatCurrency(dashboardData.faturamentoTotal),
                    icon: '💰',
                    color: 'purple',
                    detail: 'Todos os clientes'
                },
                {
                    title: 'Limite Total',
                    value: this.dataManager.formatCurrency(dashboardData.limiteCreditoTotal),
                    icon: '🏦',
                    color: 'indigo',
                    detail: 'Crédito disponível'
                }
            ];

            container.innerHTML = cards.map(card => `
                <div class="bg-white p-4 rounded-lg shadow-md">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-sm text-gray-600">${card.title}</p>
                            <p class="text-2xl font-bold text-${card.color}-600">${card.value}</p>
                            <p class="text-xs text-gray-500">${card.detail}</p>
                        </div>
                        <div class="w-10 h-10 bg-${card.color}-100 rounded-full flex items-center justify-center">
                            <span class="text-xl">${card.icon}</span>
                        </div>
                    </div>
                </div>
            `).join('');

            console.log('ClientesManager: Cards de overview renderizados');
        } catch (error) {
            console.error('ClientesManager: Erro ao renderizar cards de overview:', error);
        }
    }

    aplicarFiltros() {
        console.log('ClientesManager: Aplicando filtros...');
        try {
            let clientesFiltrados = [...this.clientes];

            if (this.filtros.search) {
                const search = this.filtros.search.toLowerCase();
                clientesFiltrados = clientesFiltrados.filter(cliente => 
                    cliente.nome.toLowerCase().includes(search) || 
                    cliente.cnpj.includes(search) ||
                    cliente.gerente.toLowerCase().includes(search)
                );
            }

            if (this.filtros.perfil) {
                clientesFiltrados = clientesFiltrados.filter(cliente => cliente.perfil === this.filtros.perfil);
            }

            if (this.filtros.regiao) {
                clientesFiltrados = clientesFiltrados.filter(cliente => cliente.regiao === this.filtros.regiao);
            }

            if (this.filtros.setor) {
                clientesFiltrados = clientesFiltrados.filter(cliente => cliente.setor === this.filtros.setor);
            }

            if (this.filtros.status) {
                clientesFiltrados = clientesFiltrados.filter(cliente => cliente.status === this.filtros.status);
            }

            if (this.filtros.scoreMin) {
                clientesFiltrados = clientesFiltrados.filter(cliente => cliente.score >= this.filtros.scoreMin);
            }

            if (this.filtros.scoreMax) {
                clientesFiltrados = clientesFiltrados.filter(cliente => cliente.score <= this.filtros.scoreMax);
            }

            console.log('ClientesManager: Filtros aplicados, resultado:', clientesFiltrados.length);
            return clientesFiltrados;
        } catch (error) {
            console.error('ClientesManager: Erro ao aplicar filtros:', error);
            return this.clientes;
        }
    }

    setupEventListeners() {
        console.log('ClientesManager: Configurando event listeners...');
        try {
            // Filtros
            const searchInput = document.getElementById('searchInput');
            const filterPerfil = document.getElementById('filterPerfil');
            const filterRegiao = document.getElementById('filterRegiao');
            const filterSetor = document.getElementById('filterSetor');
            const applyFiltersBtn = document.getElementById('applyFiltersBtn');
            const toggleViewBtn = document.getElementById('toggleViewBtn');

            // Modal
            const newClientBtn = document.getElementById('newClientBtn');
            const closeModalBtn = document.getElementById('closeModalBtn');
            const newClientForm = document.getElementById('newClientForm');

            // Search com debounce
            if (searchInput) {
                searchInput.addEventListener('input', this.debounce((e) => {
                    this.filtros.search = e.target.value;
                    this.renderClientes();
                }, 300));
            }

            // Filtros
            if (filterPerfil) {
                filterPerfil.addEventListener('change', (e) => {
                    this.filtros.perfil = e.target.value || null;
                });
            }

            if (filterRegiao) {
                filterRegiao.addEventListener('change', (e) => {
                    this.filtros.regiao = e.target.value || null;
                });
            }

            if (filterSetor) {
                filterSetor.addEventListener('change', (e) => {
                    this.filtros.setor = e.target.value || null;
                });
            }

            if (applyFiltersBtn) {
                applyFiltersBtn.addEventListener('click', () => {
                    this.renderClientes();
                });
            }

            if (toggleViewBtn) {
                toggleViewBtn.addEventListener('click', () => {
                    this.toggleView();
                });
            }

            // Modal
            if (newClientBtn) {
                newClientBtn.addEventListener('click', () => {
                    this.openNewClientModal();
                });
            }

            if (closeModalBtn) {
                closeModalBtn.addEventListener('click', () => {
                    this.closeNewClientModal();
                });
            }

            if (newClientForm) {
                newClientForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleNewClientSubmit(e);
                });
            }

            // Fechar modal ao clicar fora
            const modal = document.getElementById('newClientModal');
            if (modal) {
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        this.closeNewClientModal();
                    }
                });
            }

            console.log('ClientesManager: Event listeners configurados');
        } catch (error) {
            console.error('ClientesManager: Erro ao configurar event listeners:', error);
        }
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    openNewClientModal() {
        console.log('ClientesManager: Abrindo modal de novo cliente...');
        try {
            const modal = document.getElementById('newClientModal');
            if (modal) {
                modal.classList.remove('hidden');
                // Limpar formulário
                const form = document.getElementById('newClientForm');
                if (form) form.reset();
            }
        } catch (error) {
            console.error('ClientesManager: Erro ao abrir modal:', error);
        }
    }

    closeNewClientModal() {
        console.log('ClientesManager: Fechando modal...');
        try {
            const modal = document.getElementById('newClientModal');
            if (modal) {
                modal.classList.add('hidden');
            }
        } catch (error) {
            console.error('ClientesManager: Erro ao fechar modal:', error);
        }
    }

    async handleNewClientSubmit(event) {
        console.log('ClientesManager: Processando novo cliente...');
        try {
            const formData = new FormData(event.target);
            const clienteData = {
                nome: formData.get('razaoSocial'),
                cnpj: formData.get('cnpj'),
                perfil: formData.get('perfil'),
                setor: formData.get('setor'),
                regiao: formData.get('regiao'),
                faturamento: parseFloat(formData.get('faturamento')) || 0,
                funcionarios: parseInt(formData.get('funcionarios')) || 0,
                gerente: localStorage.getItem('currentUser') || 'Usuário'
            };

            // Validação básica
            if (!clienteData.nome || !clienteData.cnpj) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }

            // Adicionar cliente
            const novoCliente = this.dataManager.addCliente(clienteData);
            console.log('ClientesManager: Novo cliente adicionado:', novoCliente);

            // Atualizar interface
            this.loadClientes();
            this.renderClientes();
            this.renderOverviewCards();

            // Fechar modal
            this.closeNewClientModal();

            // Feedback
            alert('Cliente adicionado com sucesso!');
        } catch (error) {
            console.error('ClientesManager: Erro ao processar novo cliente:', error);
            alert('Erro ao adicionar cliente. Tente novamente.');
        }
    }

    verCliente(id) {
        console.log('ClientesManager: Visualizando cliente:', id);
        console.log('ClientesManager: this.dataManager:', this.dataManager);
        console.log('ClientesManager: window.clientesManager:', window.clientesManager);
        
        try {
            const cliente = this.dataManager.getClienteById(id);
            console.log('ClientesManager: Cliente encontrado:', cliente);
            
            if (cliente) {
                this.showClienteDetalhes(cliente);
            } else {
                console.warn('ClientesManager: Cliente não encontrado:', id);
                alert('Cliente não encontrado.');
            }
        } catch (error) {
            console.error('ClientesManager: Erro ao visualizar cliente:', error);
            alert('Erro ao carregar detalhes do cliente.');
        }
    }

    showClienteDetalhes(cliente) {
        console.log('ClientesManager: Exibindo detalhes do cliente:', cliente);
        
        const modal = document.getElementById('clienteDetalhesModal');
        const content = document.getElementById('clienteDetalhesContent');
        
        if (!modal || !content) {
            console.error('ClientesManager: Modal de detalhes não encontrado');
            return;
        }

        const scoreColors = this.dataManager.getScoreColor(cliente.score);
        const statusColors = this.dataManager.getStatusColor(cliente.status);
        
        // Calcular estatísticas do cliente
        const analisesCliente = this.dataManager.getAnalises().filter(a => a.cliente === cliente.nome);
        const totalAnalises = analisesCliente.length;
        const analisesAprovadas = analisesCliente.filter(a => a.resultado === 'Aprovado').length;
        const analisesReprovadas = analisesCliente.filter(a => a.resultado === 'Reprovado').length;
        const analisesPendentes = analisesCliente.filter(a => a.resultado === 'Pendente').length;

        content.innerHTML = `
            <!-- Cabeçalho do Cliente -->
            <div class="mb-6 p-4 bg-gray-50 rounded-lg">
                <div class="flex justify-between items-start">
                    <div class="flex-1">
                        <h2 class="text-2xl font-bold text-gray-900 mb-2">${cliente.nome}</h2>
                        <p class="text-lg text-gray-600 mb-1">CNPJ: ${cliente.cnpj}</p>
                        <p class="text-sm text-gray-500">ID: ${cliente.id}</p>
                    </div>
                    <div class="flex flex-col items-end space-y-2">
                        <span class="inline-flex px-3 py-1 text-sm font-semibold rounded-full ${scoreColors.bg} ${scoreColors.text}">
                            Score: ${cliente.score}
                        </span>
                        <span class="inline-flex px-3 py-1 text-sm font-semibold rounded-full ${statusColors.bg} ${statusColors.text}">
                            ${cliente.status}
                        </span>
                        ${cliente.inadimplencia ? `
                            <span class="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-red-100 text-red-800">
                                🚨 Inadimplente
                            </span>
                        ` : ''}
                    </div>
                </div>
            </div>

            <!-- Informações Principais -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <!-- Informações Básicas -->
                <div class="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 class="text-lg font-semibold mb-4 text-gray-800">📋 Informações Básicas</h3>
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Perfil:</span>
                            <span class="text-gray-900">${cliente.perfil}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Setor:</span>
                            <span class="text-gray-900">${cliente.setor}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Região:</span>
                            <span class="text-gray-900">${cliente.regiao}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Gerente:</span>
                            <span class="text-gray-900">${cliente.gerente}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Funcionários:</span>
                            <span class="text-gray-900">${this.dataManager.formatNumber(cliente.funcionarios)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Data de Cadastro:</span>
                            <span class="text-gray-900">${this.dataManager.formatDate(cliente.dataCadastro)}</span>
                        </div>
                    </div>
                </div>

                <!-- Informações Financeiras -->
                <div class="bg-white p-4 rounded-lg border border-gray-200">
                    <h3 class="text-lg font-semibold mb-4 text-gray-800">💰 Informações Financeiras</h3>
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Faturamento:</span>
                            <span class="text-gray-900 font-semibold">${this.dataManager.formatCurrency(cliente.faturamento)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Limite de Crédito:</span>
                            <span class="text-gray-900 font-semibold">${this.dataManager.formatCurrency(cliente.limiteCredito)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Utilização:</span>
                            <span class="text-gray-900">${this.dataManager.formatCurrency(cliente.utilizacaoCredito)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="font-medium text-gray-700">Disponível:</span>
                            <span class="text-green-600 font-semibold">${this.dataManager.formatCurrency(cliente.limiteCredito - cliente.utilizacaoCredito)}</span>
                        </div>
                        <div class="mt-4">
                            <div class="flex justify-between text-sm mb-1">
                                <span class="text-gray-600">Utilização do Crédito</span>
                                <span class="text-gray-600">${Math.round((cliente.utilizacaoCredito / cliente.limiteCredito) * 100)}%</span>
                            </div>
                            <div class="w-full bg-gray-200 rounded-full h-3">
                                <div class="bg-blue-600 h-3 rounded-full" style="width: ${(cliente.utilizacaoCredito / cliente.limiteCredito) * 100}%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Histórico de Análises -->
            <div class="bg-white p-4 rounded-lg border border-gray-200 mb-6">
                <h3 class="text-lg font-semibold mb-4 text-gray-800">📊 Histórico de Análises</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div class="text-center p-3 bg-blue-50 rounded-lg">
                        <div class="text-2xl font-bold text-blue-600">${totalAnalises}</div>
                        <div class="text-sm text-gray-600">Total</div>
                    </div>
                    <div class="text-center p-3 bg-green-50 rounded-lg">
                        <div class="text-2xl font-bold text-green-600">${analisesAprovadas}</div>
                        <div class="text-sm text-gray-600">Aprovadas</div>
                    </div>
                    <div class="text-center p-3 bg-red-50 rounded-lg">
                        <div class="text-2xl font-bold text-red-600">${analisesReprovadas}</div>
                        <div class="text-sm text-gray-600">Reprovadas</div>
                    </div>
                    <div class="text-center p-3 bg-yellow-50 rounded-lg">
                        <div class="text-2xl font-bold text-yellow-600">${analisesPendentes}</div>
                        <div class="text-sm text-gray-600">Pendentes</div>
                    </div>
                </div>
                
                ${totalAnalises > 0 ? `
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Analista</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Resultado</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Observações</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200">
                                ${analisesCliente.slice(0, 5).map(analise => `
                                    <tr>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${this.dataManager.formatDate(analise.data)}</td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${analise.analista}</td>
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                                analise.resultado === 'Aprovado' ? 'bg-green-100 text-green-800' :
                                                analise.resultado === 'Reprovado' ? 'bg-red-100 text-red-800' :
                                                'bg-yellow-100 text-yellow-800'
                                            }">
                                                ${analise.resultado}
                                            </span>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${analise.score}</td>
                                        <td class="px-6 py-4 text-sm text-gray-900">${analise.observacoes || '-'}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : `
                    <div class="text-center py-8 text-gray-500">
                        <div class="text-4xl mb-2">📋</div>
                        <p>Nenhuma análise encontrada para este cliente</p>
                    </div>
                `}
            </div>

            <!-- Ações -->
            <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button onclick="window.clientesManager.closeClienteDetalhes()" 
                        class="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    Fechar
                </button>
                <button onclick="window.clientesManager.editarCliente(${cliente.id})" 
                        class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    ✏️ Editar Cliente
                </button>
                <button onclick="window.clientesManager.novaAnalise(${cliente.id})" 
                        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    🔍 Nova Análise
                </button>
            </div>
        `;

        // Mostrar modal
        modal.classList.remove('hidden');
        
        // Configurar fechamento do modal
        this.setupDetalhesModalEvents();
    }

    setupDetalhesModalEvents() {
        const modal = document.getElementById('clienteDetalhesModal');
        const closeBtn = document.getElementById('closeDetalhesModalBtn');
        
        if (closeBtn) {
            closeBtn.onclick = () => this.closeClienteDetalhes();
        }
        
        if (modal) {
            modal.onclick = (e) => {
                if (e.target === modal) {
                    this.closeClienteDetalhes();
                }
            };
        }
    }

    closeClienteDetalhes() {
        const modal = document.getElementById('clienteDetalhesModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    novaAnalise(clienteId) {
        console.log('ClientesManager: Iniciando nova análise para cliente:', clienteId);
        // Redirecionar para página de análises com o cliente pré-selecionado
        window.location.href = `analises.html?cliente=${clienteId}`;
    }

    editarCliente(id) {
        console.log('ClientesManager: Editando cliente:', id);
        try {
            const cliente = this.dataManager.getClienteById(id);
            if (cliente) {
                // Por enquanto, mostrar alerta informativo
                // Em uma implementação completa, abriria um modal de edição
                alert(`Funcionalidade de edição em desenvolvimento.\n\nCliente: ${cliente.nome}\nID: ${cliente.id}\n\nEsta funcionalidade permitirá editar todos os dados do cliente.`);
            } else {
                console.warn('ClientesManager: Cliente não encontrado:', id);
                alert('Cliente não encontrado.');
            }
        } catch (error) {
            console.error('ClientesManager: Erro ao editar cliente:', error);
            alert('Erro ao carregar dados do cliente para edição.');
        }
    }

    toggleView() {
        console.log('ClientesManager: Alternando visualização...');
        try {
            const container = document.getElementById('clientesContainer');
            if (container) {
                const isGrid = container.classList.contains('grid');
                if (isGrid) {
                    container.classList.remove('grid', 'grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-3');
                    container.classList.add('space-y-4');
                } else {
                    container.classList.remove('space-y-4');
                    container.classList.add('grid', 'grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-3', 'gap-6');
                }
            }
        } catch (error) {
            console.error('ClientesManager: Erro ao alternar visualização:', error);
        }
    }

    limparFiltros() {
        console.log('ClientesManager: Limpando filtros...');
        try {
            this.filtros = {};
            
            // Limpar campos
            const searchInput = document.getElementById('searchInput');
            const filterPerfil = document.getElementById('filterPerfil');
            const filterRegiao = document.getElementById('filterRegiao');
            const filterSetor = document.getElementById('filterSetor');

            if (searchInput) searchInput.value = '';
            if (filterPerfil) filterPerfil.value = '';
            if (filterRegiao) filterRegiao.value = '';
            if (filterSetor) filterSetor.value = '';

            // Re-renderizar
            this.renderClientes();
        } catch (error) {
            console.error('ClientesManager: Erro ao limpar filtros:', error);
        }
    }
}

// Exportar para uso global
console.log('ClientesManager: Exportando classe para window...');
window.ClientesManager = ClientesManager;
console.log('ClientesManager: Classe exportada para window.ClientesManager');

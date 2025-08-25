/**
 * Módulo de Análises
 * Gerencia a página de análises de crédito usando dados centralizados
 */

class AnalisesManager {
    constructor() {
        console.log('AnalisesManager: Inicializando com dados centralizados...');
        this.analises = [];
        this.filteredAnalises = [];
        this.dataManager = null;
        this.init();
    }

    init() {
        try {
            // Inicializar DataManager se não existir
            if (!window.dataManager) {
                console.log('AnalisesManager: Criando instância do DataManager...');
                window.dataManager = new DataManager();
            }
            
            this.dataManager = window.dataManager;
            console.log('AnalisesManager: DataManager inicializado:', this.dataManager);
            
            this.loadAnalises();
            this.setupEventListeners();
            this.renderAnalisesTable();
            this.setupFormValidation();
            this.renderOverviewCards();
            this.renderStatistics();
            
            console.log('AnalisesManager: Inicialização concluída com sucesso');
        } catch (error) {
            console.error('AnalisesManager: Erro na inicialização:', error);
        }
    }

    loadAnalises() {
        try {
            // Carregar dados das análises do DataManager centralizado
            this.analises = this.dataManager.getAnalises();
            this.filteredAnalises = [...this.analises];
            console.log('AnalisesManager: Análises carregadas:', this.analises.length);
        } catch (error) {
            console.error('AnalisesManager: Erro ao carregar análises:', error);
            this.analises = [];
            this.filteredAnalises = [];
        }
    }

    renderAnalisesTable() {
        const tableBody = document.getElementById('analisesTableBody');
        if (!tableBody) {
            console.warn('AnalisesManager: Tabela de análises não encontrada');
            return;
        }

        if (this.filteredAnalises.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center py-8 text-gray-500">
                        Nenhuma análise encontrada com os filtros aplicados
                    </td>
                </tr>
            `;
            return;
        }

        // Limitar a 50 análises por página para performance
        const analisesParaMostrar = this.filteredAnalises.slice(0, 50);
        
        const rows = analisesParaMostrar.map(analise => this.createAnaliseRow(analise)).join('');
        
        // Adicionar informação sobre total de análises
        const totalInfo = this.filteredAnalises.length > 50 ? 
            `<tr><td colspan="9" class="text-center py-2 text-sm text-gray-600 bg-gray-50">
                Mostrando 50 de ${this.filteredAnalises.length} análises. Use os filtros para refinar a busca.
            </td></tr>` : '';
        
        tableBody.innerHTML = rows + totalInfo;
        console.log('AnalisesManager: Tabela de análises renderizada com', analisesParaMostrar.length, 'de', this.filteredAnalises.length, 'análises');
    }

    createAnaliseRow(analise) {
        const scoreColors = this.dataManager.getScoreColor(analise.score);
        const resultadoColors = this.dataManager.getResultadoColor(analise.resultado);
        const statusColors = this.dataManager.getStatusColor(analise.status);
        
        return `
            <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-4 py-3 text-sm text-gray-900">
                    <div class="font-medium">${analise.cliente}</div>
                    <div class="text-xs text-gray-500">ID: ${analise.clienteId || analise.id}</div>
                </td>
                <td class="px-4 py-3 text-sm text-gray-900">${analise.analista}</td>
                <td class="px-4 py-3 text-sm text-gray-900">${this.dataManager.formatDate(analise.data)}</td>
                <td class="px-4 py-3">
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${scoreColors.bg} ${scoreColors.text}">
                        ${analise.score}
                    </span>
                </td>
                <td class="px-4 py-3">
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${resultadoColors.bg} ${resultadoColors.text}">
                        ${analise.resultado}
                    </span>
                </td>
                <td class="px-4 py-3">
                    <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}">
                        ${analise.status}
                    </span>
                </td>
                <td class="px-4 py-3 text-sm text-gray-900 max-w-xs">
                    <div class="truncate" title="${analise.recomendacao}">
                        ${analise.recomendacao}
                    </div>
                </td>
                <td class="px-4 py-3 text-sm text-gray-900 max-w-xs">
                    <div class="truncate" title="${analise.observacoes}">
                        ${analise.observacoes}
                    </div>
                </td>
                <td class="px-4 py-3 text-sm text-gray-900">
                    <div class="flex space-x-2">
                        <button onclick="window.analisesManager.verAnalise(${analise.id})" 
                                class="text-blue-600 hover:text-blue-800 transition-colors" title="Ver detalhes">
                            👁️ Ver
                        </button>
                        <button onclick="window.analisesManager.editarAnalise(${analise.id})" 
                                class="text-green-600 hover:text-green-800 transition-colors" title="Editar análise">
                            ✏️ Editar
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }

    renderOverviewCards() {
        const container = document.getElementById('overviewCards');
        if (!container) {
            console.warn('AnalisesManager: Container de cards de visão geral não encontrado');
            return;
        }

        const totalAnalises = this.analises.length;
        const analisesAprovadas = this.analises.filter(a => a.resultado === 'APROVADO').length;
        const analisesReprovadas = this.analises.filter(a => a.resultado === 'REPROVADO').length;
        const analisesPendentes = this.analises.filter(a => a.status === 'EM_ANALISE' || a.status === 'PENDENTE').length;
        const analisesConcluidas = this.analises.filter(a => a.status === 'CONCLUIDO').length;
        const scoreMedio = this.analises.length > 0 ? 
            Math.round(this.analises.reduce((sum, a) => sum + a.score, 0) / this.analises.length) : 0;

        const cards = [
            {
                title: 'Total de Análises',
                value: this.dataManager.formatNumber(totalAnalises),
                icon: '📊',
                color: 'blue',
                description: 'Análises realizadas no sistema'
            },
            {
                title: 'Aprovadas',
                value: this.dataManager.formatNumber(analisesAprovadas),
                icon: '✅',
                color: 'green',
                description: `${Math.round((analisesAprovadas / totalAnalises) * 100)}% de aprovação`
            },
            {
                title: 'Reprovadas',
                value: this.dataManager.formatNumber(analisesReprovadas),
                icon: '❌',
                color: 'red',
                description: `${Math.round((analisesReprovadas / totalAnalises) * 100)}% de reprovação`
            },
            {
                title: 'Pendentes',
                value: this.dataManager.formatNumber(analisesPendentes),
                icon: '⏳',
                color: 'yellow',
                description: 'Aguardando análise'
            },
            {
                title: 'Concluídas',
                value: this.dataManager.formatNumber(analisesConcluidas),
                icon: '✅',
                color: 'purple',
                description: 'Análises finalizadas'
            },
            {
                title: 'Score Médio',
                value: scoreMedio.toString(),
                icon: '📈',
                color: 'indigo',
                description: 'Score médio das análises'
            }
        ];

        container.innerHTML = cards.map(card => this.createOverviewCard(card)).join('');
        console.log('AnalisesManager: Cards de visão geral renderizados com', totalAnalises, 'análises');
    }

    createOverviewCard(card) {
        const colorClasses = {
            blue: 'bg-blue-500',
            green: 'bg-green-500',
            red: 'bg-red-500',
            yellow: 'bg-yellow-500',
            purple: 'bg-purple-500',
            indigo: 'bg-indigo-500'
        };

        return `
            <div class="bg-white p-6 rounded-lg shadow-md">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div class="w-12 h-12 ${colorClasses[card.color]} rounded-lg flex items-center justify-center">
                            <span class="text-2xl">${card.icon}</span>
                        </div>
                    </div>
                    <div class="ml-4">
                        <h3 class="text-lg font-semibold text-gray-900">${card.title}</h3>
                        <p class="text-3xl font-bold text-gray-900">${card.value}</p>
                        <p class="text-sm text-gray-600">${card.description}</p>
                    </div>
                </div>
            </div>
        `;
    }

    renderStatistics() {
        const container = document.getElementById('statisticsSection');
        if (!container) {
            console.warn('AnalisesManager: Seção de estatísticas não encontrada');
            return;
        }

        // Estatísticas por resultado
        const resultados = this.dataManager.getEstatisticasPorResultado();
        const setores = this.dataManager.getEstatisticasPorSetor();
        const regioes = this.dataManager.getEstatisticasPorRegiao();

        // Estatísticas adicionais dos dados mock
        const analisesPorScore = this.getAnalisesPorScore();
        const analisesPorAnalista = this.getAnalisesPorAnalista();
        const analisesPorMes = this.getAnalisesPorMes();

        container.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                <!-- Estatísticas por Resultado -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Resultados das Análises</h3>
                    <div class="space-y-3">
                        ${Object.entries(resultados).map(([resultado, count]) => `
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-600">${resultado}</span>
                                <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(count)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Estatísticas por Setor -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Análises por Setor</h3>
                    <div class="space-y-3">
                        ${Object.entries(setores).slice(0, 10).map(([setor, data]) => `
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-600">${setor}</span>
                                <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(data.analises || 0)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Estatísticas por Região -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Análises por Região</h3>
                    <div class="space-y-3">
                        ${Object.entries(regioes).map(([regiao, data]) => `
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-600">${regiao}</span>
                                <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(data.analises || 0)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Estatísticas por Score -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Distribuição por Score</h3>
                    <div class="space-y-3">
                        ${Object.entries(analisesPorScore).map(([faixa, count]) => `
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-600">${faixa}</span>
                                <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(count)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Top Analistas -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Top Analistas</h3>
                    <div class="space-y-3">
                        ${Object.entries(analisesPorAnalista).slice(0, 8).map(([analista, count]) => `
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-600">${analista}</span>
                                <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(count)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Análises por Mês -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Análises por Mês</h3>
                    <div class="space-y-3">
                        ${Object.entries(analisesPorMes).slice(0, 6).map(([mes, count]) => `
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-600">${mes}</span>
                                <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(count)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        console.log('AnalisesManager: Estatísticas renderizadas com dados completos');
    }

    getAnalisesPorScore() {
        const faixas = {
            '800-1000': 0,
            '700-799': 0,
            '600-699': 0,
            '500-599': 0,
            '400-499': 0
        };

        this.analises.forEach(analise => {
            if (analise.score >= 800) faixas['800-1000']++;
            else if (analise.score >= 700) faixas['700-799']++;
            else if (analise.score >= 600) faixas['600-699']++;
            else if (analise.score >= 500) faixas['500-599']++;
            else faixas['400-499']++;
        });

        return faixas;
    }

    getAnalisesPorAnalista() {
        const analistas = {};
        this.analises.forEach(analise => {
            analistas[analise.analista] = (analistas[analise.analista] || 0) + 1;
        });

        // Ordenar por quantidade de análises
        return Object.fromEntries(
            Object.entries(analistas).sort(([,a], [,b]) => b - a)
        );
    }

    getAnalisesPorMes() {
        const meses = {};
        this.analises.forEach(analise => {
            const data = new Date(analise.data);
            const mesAno = `${data.getMonth() + 1}/${data.getFullYear()}`;
            meses[mesAno] = (meses[mesAno] || 0) + 1;
        });

        // Ordenar por data
        return Object.fromEntries(
            Object.entries(meses).sort(([a], [b]) => {
                const [mesA, anoA] = a.split('/');
                const [mesB, anoB] = b.split('/');
                return new Date(anoA, mesA - 1) - new Date(anoB, mesB - 1);
            })
        );
    }

    applyFilters() {
        const status = document.getElementById('filterStatus')?.value;
        const analista = document.getElementById('filterAnalista')?.value;
        const data = document.getElementById('filterData')?.value;

        this.filteredAnalises = this.analises.filter(analise => {
            let matches = true;

            if (status && analise.status !== status) matches = false;
            if (analista && analise.analista !== analista) matches = false;
            if (data && analise.data !== data) matches = false;

            return matches;
        });

        this.renderAnalisesTable();
        console.log('AnalisesManager: Filtros aplicados, análises filtradas:', this.filteredAnalises.length);
    }

    setupEventListeners() {
        // Event listeners para filtros
        const filterStatus = document.getElementById('filterStatus');
        const filterAnalista = document.getElementById('filterAnalista');
        const filterData = document.getElementById('filterData');
        const applyFiltersBtn = document.getElementById('applyFilters');

        if (filterStatus) filterStatus.addEventListener('change', () => this.applyFilters());
        if (filterAnalista) filterAnalista.addEventListener('change', () => this.applyFilters());
        if (filterData) filterData.addEventListener('change', () => this.applyFilters());
        if (applyFiltersBtn) applyFiltersBtn.addEventListener('click', () => this.applyFilters());

        // Event listeners para modal
        const newAnalysisBtn = document.getElementById('newAnalysisBtn');
        if (newAnalysisBtn) {
            newAnalysisBtn.addEventListener('click', () => this.openNewAnalysisModal());
        }

        // Event listeners para formulário
        const newAnalysisForm = document.getElementById('newAnalysisForm');
        if (newAnalysisForm) {
            newAnalysisForm.addEventListener('submit', (e) => this.handleNewAnalysisSubmit(e));
        }

        // Event listener para cálculo de score
        const calcularScoreBtn = document.getElementById('calcularScoreBtn');
        if (calcularScoreBtn) {
            calcularScoreBtn.addEventListener('click', () => this.calcularScore());
        }

        // Event listeners para fechar modal
        const closeModalBtns = document.querySelectorAll('[data-close-modal]');
        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => this.closeNewAnalysisModal());
        });

        // Fechar modal ao clicar fora
        const modal = document.getElementById('newAnalysisModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeNewAnalysisModal();
                }
            });
        }

        // Popular filtros com dados mock
        this.populateFilters();

        console.log('AnalisesManager: Event listeners configurados');
    }

    populateFilters() {
        console.log('AnalisesManager: Populando filtros com dados mock...');
        
        // Popular filtro de status
        this.populateStatusFilter();
        
        // Popular filtro de analista
        this.populateAnalistaFilter();
        
        // Popular filtro de data
        this.populateDataFilter();
        
        console.log('AnalisesManager: Filtros populados com sucesso');
    }

    populateStatusFilter() {
        const filterStatus = document.getElementById('filterStatus');
        if (!filterStatus) return;

        // Obter todos os status únicos das análises
        const statusUnicos = [...new Set(this.analises.map(a => a.status))].sort();
        
        filterStatus.innerHTML = '<option value="">Todos os Status</option>' +
            statusUnicos.map(status => 
                `<option value="${status}">${status}</option>`
            ).join('');
        
        console.log('AnalisesManager: Filtro de status populado com', statusUnicos.length, 'opções');
    }

    populateAnalistaFilter() {
        const filterAnalista = document.getElementById('filterAnalista');
        if (!filterAnalista) return;

        // Obter todos os analistas únicos das análises
        const analistasUnicos = [...new Set(this.analises.map(a => a.analista))].sort();
        
        filterAnalista.innerHTML = '<option value="">Todos os Analistas</option>' +
            analistasUnicos.map(analista => 
                `<option value="${analista}">${analista}</option>`
            ).join('');
        
        console.log('AnalisesManager: Filtro de analista populado com', analistasUnicos.length, 'opções');
    }

    populateDataFilter() {
        const filterData = document.getElementById('filterData');
        if (!filterData) return;

        // Obter todas as datas únicas das análises
        const datasUnicas = [...new Set(this.analises.map(a => a.data))].sort().reverse();
        
        // Limitar a 50 datas mais recentes para não sobrecarregar o select
        const datasLimitadas = datasUnicas.slice(0, 50);
        
        filterData.innerHTML = '<option value="">Todas as Datas</option>' +
            datasLimitadas.map(data => 
                `<option value="${data}">${this.dataManager.formatDate(data)}</option>`
            ).join('');
        
        console.log('AnalisesManager: Filtro de data populado com', datasLimitadas.length, 'opções');
    }

    setupFormValidation() {
        const form = document.getElementById('newAnalysisForm');
        if (!form) return;

        const requiredFields = ['cliente', 'analista', 'data', 'score'];
        
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('blur', () => this.validateField(field));
                field.addEventListener('input', () => this.clearFieldError(field));
            }
        });

        console.log('AnalisesManager: Validação de formulário configurada');
    }

    validateField(field) {
        if (!field.value.trim()) {
            this.showFieldError(field, 'Este campo é obrigatório');
            return false;
        }
        return true;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        field.classList.add('border-red-500');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'text-red-500 text-sm mt-1';
        errorDiv.textContent = message;
        errorDiv.id = `${field.id}-error`;
        
        field.parentNode.appendChild(errorDiv);
    }

    clearFieldError(field) {
        field.classList.remove('border-red-500');
        const errorDiv = document.getElementById(`${field.id}-error`);
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    openNewAnalysisModal() {
        const modal = document.getElementById('newAnalysisModal');
        if (modal) {
            modal.classList.remove('hidden');
            this.populateClientSelect();
            this.populateAnalistaInput();
            this.setCurrentDate();
        }
    }

    closeNewAnalysisModal() {
        const modal = document.getElementById('newAnalysisModal');
        if (modal) {
            modal.classList.add('hidden');
            this.resetForm();
        }
    }

    populateClientSelect() {
        const select = document.getElementById('clienteSelect');
        if (!select) return;

        const clientes = this.dataManager.getClientes();
        select.innerHTML = '<option value="">Selecione um cliente</option>' +
            clientes.map(cliente => 
                `<option value="${cliente.nome}">${cliente.nome} (${cliente.cnpj})</option>`
            ).join('');
        
        console.log('AnalisesManager: Select de clientes populado com', clientes.length, 'clientes');
    }

    populateAnalistaInput() {
        const input = document.getElementById('analistaInput');
        if (input) {
            const currentUser = localStorage.getItem('currentUser') || 'Analista';
            input.value = currentUser;
        }
    }

    setCurrentDate() {
        const dateInput = document.getElementById('dataAnalise');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.value = today;
        }
    }

    resetForm() {
        const form = document.getElementById('newAnalysisForm');
        if (form) {
            form.reset();
        }
        
        // Limpar campos específicos
        const scoreInput = document.getElementById('scoreCalculado');
        if (scoreInput) {
            scoreInput.value = '';
        }
        
        console.log('AnalisesManager: Formulário resetado');
    }

    clearAllFieldErrors() {
        const errorDivs = document.querySelectorAll('[id$="-error"]');
        errorDivs.forEach(div => div.remove());
        
        const fields = document.querySelectorAll('.border-red-500');
        fields.forEach(field => field.classList.remove('border-red-500'));
    }

    async handleNewAnalysisSubmit(event) {
        event.preventDefault();
        console.log('AnalisesManager: Processando nova análise...');
        
        try {
            const formData = new FormData(event.target);
            
            // Validar campos obrigatórios
            const cliente = formData.get('clienteSelect') || document.getElementById('clienteSelect')?.value;
            const data = formData.get('dataAnalise') || document.getElementById('dataAnalise')?.value;
            const score = formData.get('scoreCalculado') || document.getElementById('scoreCalculado')?.value;
            const resultado = formData.get('resultadoSelect') || document.getElementById('resultadoSelect')?.value;
            
            if (!cliente || !data || !score || !resultado) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Criar objeto da análise
            const novaAnalise = {
                id: Date.now(), // ID único
                cliente: cliente,
                analista: localStorage.getItem('currentUser') || 'Analista',
                data: data,
                score: parseInt(score),
                resultado: resultado,
                status: 'Concluído',
                recomendacao: formData.get('recomendacaoInput') || document.getElementById('recomendacaoInput')?.value || '',
                observacoes: formData.get('observacoesInput') || document.getElementById('observacoesInput')?.value || '',
                faturamento: parseFloat(formData.get('faturamentoAnual') || document.getElementById('faturamentoAnual')?.value || 0),
                funcionarios: parseInt(formData.get('numeroFuncionarios') || document.getElementById('numeroFuncionarios')?.value || 0),
                tempoMercado: parseInt(formData.get('tempoMercado') || document.getElementById('tempoMercado')?.value || 0),
                historicoPagamentos: formData.get('historicoPagamentos') || document.getElementById('historicoPagamentos')?.value || ''
            };
            
            // Adicionar análise ao DataManager
            this.dataManager.addAnalise(novaAnalise);
            
            // Atualizar lista de análises
            this.loadAnalises();
            this.renderAnalisesTable();
            this.renderOverviewCards();
            this.renderStatistics();
            
            // Fechar modal
            this.closeNewAnalysisModal();
            
            // Feedback
            alert('Análise salva com sucesso!');
            
            console.log('AnalisesManager: Nova análise criada:', novaAnalise);
            
        } catch (error) {
            console.error('AnalisesManager: Erro ao processar análise:', error);
            alert('Erro ao salvar análise. Tente novamente.');
        }
    }

    showSuccessMessage(message) {
        // Implementar toast de sucesso
        console.log('SUCESSO:', message);
    }

    showErrorMessage(message) {
        // Implementar toast de erro
        console.error('ERRO:', message);
    }

    verAnalise(id) {
        const analise = this.analises.find(a => a.id === id);
        if (analise) {
            // Criar modal com detalhes completos da análise
            this.showAnaliseDetalhes(analise);
        } else {
            alert('Análise não encontrada.');
        }
    }

    showAnaliseDetalhes(analise) {
        // Criar modal dinamicamente
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-gray-600 bg-opacity-50 z-50 flex items-center justify-center p-4';
        modal.id = 'analiseDetalhesModal';
        
        const scoreColors = this.dataManager.getScoreColor(analise.score);
        const resultadoColors = this.dataManager.getResultadoColor(analise.resultado);
        const statusColors = this.dataManager.getStatusColor(analise.status);
        
        modal.innerHTML = `
            <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <div class="flex items-center justify-between p-6 border-b border-gray-200">
                    <h3 class="text-xl font-semibold">Detalhes da Análise #${analise.id}</h3>
                    <button onclick="document.getElementById('analiseDetalhesModal').remove()" class="text-gray-400 hover:text-gray-600">
                        <span class="text-2xl">&times;</span>
                    </button>
                </div>
                
                <div class="p-6 space-y-6">
                    <!-- Informações Básicas -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Informações Básicas</h4>
                            <div class="space-y-3">
                                <div>
                                    <span class="font-medium text-gray-700">Cliente:</span>
                                    <span class="ml-2 text-gray-900">${analise.cliente}</span>
                                </div>
                                <div>
                                    <span class="font-medium text-gray-700">Analista:</span>
                                    <span class="ml-2 text-gray-900">${analise.analista}</span>
                                </div>
                                <div>
                                    <span class="font-medium text-gray-700">Data da Análise:</span>
                                    <span class="ml-2 text-gray-900">${this.dataManager.formatDate(analise.data)}</span>
                                </div>
                                <div>
                                    <span class="font-medium text-gray-700">Score:</span>
                                    <span class="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${scoreColors.bg} ${scoreColors.text}">
                                        ${analise.score}
                                    </span>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Resultado e Status</h4>
                            <div class="space-y-3">
                                <div>
                                    <span class="font-medium text-gray-700">Resultado:</span>
                                    <span class="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${resultadoColors.bg} ${resultadoColors.text}">
                                        ${analise.resultado}
                                    </span>
                                </div>
                                <div>
                                    <span class="font-medium text-gray-700">Status:</span>
                                    <span class="ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors.bg} ${statusColors.text}">
                                        ${analise.status}
                                    </span>
                                </div>
                                ${analise.risco ? `
                                <div>
                                    <span class="font-medium text-gray-700">Risco:</span>
                                    <span class="ml-2 text-gray-900">${analise.risco}</span>
                                </div>
                                ` : ''}
                                ${analise.prazoAnalise ? `
                                <div>
                                    <span class="font-medium text-gray-700">Prazo de Análise:</span>
                                    <span class="ml-2 text-gray-900">${analise.prazoAnalise}</span>
                                </div>
                                ` : ''}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Recomendações e Observações -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Recomendação</h4>
                            <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">${analise.recomendacao}</p>
                        </div>
                        <div>
                            <h4 class="text-lg font-semibold mb-4">Observações</h4>
                            <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">${analise.observacoes}</p>
                        </div>
                    </div>
                    
                    <!-- Documentos Analisados -->
                    ${analise.documentosAnalisados && analise.documentosAnalisados.length > 0 ? `
                    <div>
                        <h4 class="text-lg font-semibold mb-4">Documentos Analisados</h4>
                        <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                            ${analise.documentosAnalisados.map(doc => `
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                                    📄 ${doc}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    <!-- Fatores Positivos e Negativos -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        ${analise.fatoresPositivos && analise.fatoresPositivos.length > 0 ? `
                        <div>
                            <h4 class="text-lg font-semibold mb-4 text-green-700">✅ Fatores Positivos</h4>
                            <ul class="space-y-2">
                                ${analise.fatoresPositivos.map(fator => `
                                    <li class="flex items-start">
                                        <span class="text-green-500 mr-2">•</span>
                                        <span class="text-gray-700">${fator}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        ` : ''}
                        
                        ${analise.fatoresNegativos && analise.fatoresNegativos.length > 0 ? `
                        <div>
                            <h4 class="text-lg font-semibold mb-4 text-red-700">❌ Fatores Negativos</h4>
                            <ul class="space-y-2">
                                ${analise.fatoresNegativos.map(fator => `
                                    <li class="flex items-start">
                                        <span class="text-red-500 mr-2">•</span>
                                        <span class="text-gray-700">${fator}</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                        ` : ''}
                    </div>
                    
                    <!-- Informações Financeiras -->
                    ${analise.limiteSugerido || analise.taxaJuros ? `
                    <div>
                        <h4 class="text-lg font-semibold mb-4">Informações Financeiras</h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            ${analise.limiteSugerido ? `
                            <div>
                                <span class="font-medium text-gray-700">Limite Sugerido:</span>
                                <span class="ml-2 text-gray-900">${this.dataManager.formatCurrency(analise.limiteSugerido)}</span>
                            </div>
                            ` : ''}
                            ${analise.taxaJuros ? `
                            <div>
                                <span class="font-medium text-gray-700">Taxa de Juros:</span>
                                <span class="ml-2 text-gray-900">${analise.taxaJuros}% ao mês</span>
                            </div>
                            ` : ''}
                        </div>
                    </div>
                    ` : ''}
                    
                    <!-- Garantias -->
                    ${analise.garantias && analise.garantias.length > 0 ? `
                    <div>
                        <h4 class="text-lg font-semibold mb-4">Garantias</h4>
                        <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
                            ${analise.garantias.map(garantia => `
                                <span class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
                                    🛡️ ${garantia}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                </div>
                
                <div class="flex justify-end p-6 border-t border-gray-200">
                    <button onclick="document.getElementById('analiseDetalhesModal').remove()" 
                            class="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                        Fechar
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Fechar modal ao clicar fora
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        console.log('AnalisesManager: Modal de detalhes da análise criado para ID:', id);
    }

    editarAnalise(id) {
        const analise = this.analises.find(a => a.id === id);
        if (analise) {
            alert(`Editando análise ${id}:\nCliente: ${analise.cliente}\nAnalista: ${analise.analista}\nScore: ${analise.score}`);
        }
    }

    calcularScore() {
        console.log('AnalisesManager: Calculando score...');
        
        const faturamento = parseFloat(document.getElementById('faturamentoAnual')?.value) || 0;
        const funcionarios = parseInt(document.getElementById('numeroFuncionarios')?.value) || 0;
        const tempoMercado = parseInt(document.getElementById('tempoMercado')?.value) || 0;
        const historicoPagamentos = document.getElementById('historicoPagamentos')?.value || '';
        
        // Fórmula de cálculo do score
        let score = 0;
        
        // Faturamento (0-300 pontos)
        if (faturamento > 10000000) score += 300;
        else if (faturamento > 5000000) score += 250;
        else if (faturamento > 1000000) score += 200;
        else if (faturamento > 500000) score += 150;
        else if (faturamento > 100000) score += 100;
        else score += 50;
        
        // Funcionários (0-200 pontos)
        if (funcionarios > 100) score += 200;
        else if (funcionarios > 50) score += 150;
        else if (funcionarios > 20) score += 100;
        else if (funcionarios > 10) score += 75;
        else if (funcionarios > 5) score += 50;
        else score += 25;
        
        // Tempo de mercado (0-200 pontos)
        if (tempoMercado >= 15) score += 200;
        else if (tempoMercado >= 10) score += 150;
        else if (tempoMercado >= 5) score += 100;
        else if (tempoMercado >= 3) score += 75;
        else if (tempoMercado >= 1) score += 50;
        else score += 25;
        
        // Histórico de pagamentos (0-300 pontos)
        switch (historicoPagamentos) {
            case 'excelente': score += 300; break;
            case 'bom': score += 200; break;
            case 'regular': score += 100; break;
            case 'ruim': score += 0; break;
            default: score += 50;
        }
        
        // Limitar score entre 0 e 1000
        score = Math.min(Math.max(score, 0), 1000);
        
        // Atualizar campo de score
        const scoreInput = document.getElementById('scoreCalculado');
        if (scoreInput) {
            scoreInput.value = score;
        }
        
        // Atualizar resultado baseado no score
        const resultadoSelect = document.getElementById('resultadoSelect');
        if (resultadoSelect) {
            if (score >= 800) {
                resultadoSelect.value = 'Aprovado';
            } else if (score >= 600) {
                resultadoSelect.value = 'Pendente';
            } else {
                resultadoSelect.value = 'Reprovado';
            }
        }
        
        console.log('AnalisesManager: Score calculado:', score);
        return score;
    }
}

// Exportar para uso global
window.AnalisesManager = AnalisesManager;
console.log('AnalisesManager: Classe exportada para window.AnalisesManager');

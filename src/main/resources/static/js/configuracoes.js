/**
 * Módulo de Configurações
 * Gerencia a página de configurações do sistema usando dados centralizados
 */

class ConfiguracoesManager {
    constructor() {
        console.log('ConfiguracoesManager: Inicializando com dados centralizados...');
        this.settings = {};
        this.dataManager = null;
        this.init();
    }

    init() {
        try {
            // Aguardar DataManager estar disponível
            this.waitForDataManager();
        } catch (error) {
            console.error('ConfiguracoesManager: Erro na inicialização:', error);
        }
    }

    waitForDataManager() {
        if (window.dataManager) {
            console.log('ConfiguracoesManager: DataManager disponível, inicializando...');
            this.dataManager = window.dataManager;
            this.loadSettings();
            this.setupEventListeners();
            this.populateUserInfo();
            this.renderSystemInfo();
            this.renderUserStatistics();
        } else {
            console.log('ConfiguracoesManager: Aguardando DataManager...');
            setTimeout(() => this.waitForDataManager(), 100);
        }
    }

    loadSettings() {
        try {
            // Carregar configurações salvas do localStorage
            const savedSettings = localStorage.getItem('finsight-settings');
            if (savedSettings) {
                this.settings = JSON.parse(savedSettings);
            } else {
                this.settings = this.getDefaultSettings();
            }
            this.applySettings();
            console.log('ConfiguracoesManager: Configurações carregadas');
        } catch (error) {
            console.error('ConfiguracoesManager: Erro ao carregar configurações:', error);
            this.settings = this.getDefaultSettings();
        }
    }

    getDefaultSettings() {
        return {
            profile: {
                fullName: '',
                email: '',
                phone: '',
                agency: ''
            },
            notifications: {
                inadimplencia: true,
                reavaliacao: true,
                documentacao: false,
                relatorios: false
            },
            display: {
                theme: 'light',
                language: 'pt-BR',
                itemsPerPage: '25',
                dateFormat: 'dd/MM/yyyy'
            },
            advanced: {
                devMode: false,
                detailedLogs: false,
                autoBackup: true
            }
        };
    }

    applySettings() {
        // Aplicar configurações aos campos do formulário
        this.updateProfileFields();
        this.updateNotificationFields();
        this.updateDisplayFields();
        this.updateAdvancedFields();
    }

    updateProfileFields() {
        const fields = ['fullName', 'email', 'phone', 'agency'];
        fields.forEach(field => {
            const element = document.getElementById(field);
            if (element && this.settings.profile[field]) {
                element.value = this.settings.profile[field];
            }
        });
    }

    updateNotificationFields() {
        const fields = ['alertInadimplencia', 'alertReavaliacao', 'alertDocumentacao', 'alertRelatorios'];
        const mapping = {
            'alertInadimplencia': 'inadimplencia',
            'alertReavaliacao': 'reavaliacao',
            'alertDocumentacao': 'documentacao',
            'alertRelatorios': 'relatorios'
        };

        fields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                const settingKey = mapping[fieldId];
                element.checked = this.settings.notifications[settingKey];
            }
        });
    }

    updateDisplayFields() {
        const fields = ['themeSelect', 'languageSelect', 'itemsPerPage', 'dateFormat'];
        const mapping = {
            'themeSelect': 'theme',
            'languageSelect': 'language',
            'itemsPerPage': 'itemsPerPage',
            'dateFormat': 'dateFormat'
        };

        fields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                const settingKey = mapping[fieldId];
                const value = this.settings.display[settingKey];
                if (value) {
                    if (element.tagName === 'SELECT') {
                        element.value = value;
                    } else {
                        element.checked = value === 'true';
                    }
                }
            }
        });
    }

    updateAdvancedFields() {
        const fields = ['devMode', 'detailedLogs', 'autoBackup'];
        fields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.checked = this.settings.advanced[fieldId];
            }
        });
    }

    populateUserInfo() {
        try {
            // Obter usuário atual do sistema
            const currentUser = localStorage.getItem('currentUser');
            if (!currentUser) {
                console.warn('ConfiguracoesManager: Usuário atual não encontrado');
                return;
            }

            // Buscar informações do usuário no DataManager
            const usuarios = this.dataManager.getUsuarios();
            const usuario = usuarios.find(u => u.nome === currentUser || u.email === currentUser);
            
            if (usuario) {
                this.populateUserFields(usuario);
                console.log('ConfiguracoesManager: Informações do usuário populadas:', usuario.nome);
            } else {
                console.warn('ConfiguracoesManager: Usuário não encontrado no sistema');
                this.populateUserFields({ nome: currentUser, email: '', telefone: '', agencia: '' });
            }
        } catch (error) {
            console.error('ConfiguracoesManager: Erro ao popular informações do usuário:', error);
        }
    }

    populateUserFields(usuario) {
        const fields = {
            'fullName': usuario.nome || '',
            'email': usuario.email || '',
            'phone': usuario.telefone || '',
            'agency': usuario.agencia || ''
        };

        Object.entries(fields).forEach(([fieldId, value]) => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.value = value;
            }
        });
    }

    renderSystemInfo() {
        const container = document.getElementById('systemInfoSection');
        if (!container) {
            console.warn('ConfiguracoesManager: Seção de informações do sistema não encontrada');
            return;
        }

        const systemData = this.dataManager.getMetricas();
        const configData = this.dataManager.getConfiguracoes();

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Informações do Sistema -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Informações do Sistema</h3>
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Versão:</span>
                            <span class="font-semibold text-gray-900">${configData.versao || '1.0.0'}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Última Atualização:</span>
                            <span class="font-semibold text-gray-900">${this.dataManager.formatDate(configData.ultimaAtualizacao || new Date().toISOString())}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Ambiente:</span>
                            <span class="font-semibold text-gray-900">${configData.ambiente || 'Desenvolvimento'}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Banco de Dados:</span>
                            <span class="font-semibold text-gray-900">${configData.bancoDados || 'H2 (Mock)'}</span>
                        </div>
                    </div>
                </div>

                <!-- Métricas do Sistema -->
                <div class="bg-white p-6 rounded-lg shadow-md">
                    <h3 class="text-lg font-semibold mb-4">Métricas do Sistema</h3>
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Total de Usuários:</span>
                            <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(systemData.totalUsuarios || 0)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Usuários Ativos:</span>
                            <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(systemData.usuariosAtivos || 0)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Sessões Ativas:</span>
                            <span class="font-semibold text-gray-900">${this.dataManager.formatNumber(systemData.sessoesAtivas || 0)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-sm text-gray-600">Uptime:</span>
                            <span class="font-semibold text-gray-900">${systemData.uptime || '99.9%'}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        console.log('ConfiguracoesManager: Informações do sistema renderizadas');
    }

    renderUserStatistics() {
        const container = document.getElementById('userStatsSection');
        if (!container) {
            console.warn('ConfiguracoesManager: Seção de estatísticas do usuário não encontrada');
            return;
        }

        const currentUser = localStorage.getItem('currentUser');
        const usuarios = this.dataManager.getUsuarios();
        const usuario = usuarios.find(u => u.nome === currentUser || u.email === currentUser);
        
        if (!usuario) {
            container.innerHTML = '<p class="text-gray-500">Usuário não encontrado</p>';
            return;
        }

        // Calcular estatísticas do usuário
        const clientes = this.dataManager.getClientes();
        const analises = this.dataManager.getAnalises();
        const notificacoes = this.dataManager.getNotificacoes();

        const clientesGerenciados = clientes.filter(c => c.gerente === usuario.nome).length;
        const analisesRealizadas = analises.filter(a => a.analista === usuario.nome).length;
        const notificacoesRecebidas = notificacoes.filter(n => n.usuario === usuario.nome).length;

        container.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-md">
                <h3 class="text-lg font-semibold mb-4">Estatísticas do Usuário</h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="text-center">
                        <div class="text-2xl font-bold text-blue-600">${this.dataManager.formatNumber(clientesGerenciados)}</div>
                        <div class="text-sm text-gray-600">Clientes Gerenciados</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-green-600">${this.dataManager.formatNumber(analisesRealizadas)}</div>
                        <div class="text-sm text-gray-600">Análises Realizadas</div>
                    </div>
                    <div class="text-center">
                        <div class="text-2xl font-bold text-yellow-600">${this.dataManager.formatNumber(notificacoesRecebidas)}</div>
                        <div class="text-sm text-gray-600">Notificações</div>
                    </div>
                </div>
                
                <div class="mt-6 pt-4 border-t">
                    <h4 class="font-medium text-gray-900 mb-2">Informações do Perfil</h4>
                    <div class="space-y-2 text-sm text-gray-600">
                        <div><strong>Cargo:</strong> ${usuario.cargo || 'Não informado'}</div>
                        <div><strong>Perfil:</strong> ${usuario.perfil || 'Não informado'}</div>
                        <div><strong>Agência:</strong> ${usuario.agencia || 'Não informada'}</div>
                        <div><strong>Data de Cadastro:</strong> ${this.dataManager.formatDate(usuario.dataCadastro || new Date().toISOString())}</div>
                    </div>
                </div>
            </div>
        `;

        console.log('ConfiguracoesManager: Estatísticas do usuário renderizadas');
    }

    setupEventListeners() {
        // Event listeners para campos de perfil
        const profileFields = ['fullName', 'email', 'phone', 'agency'];
        profileFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.addEventListener('change', () => this.updateProfileSetting(fieldId, element.value));
            }
        });

        // Event listeners para notificações
        const notificationFields = ['alertInadimplencia', 'alertReavaliacao', 'alertDocumentacao', 'alertRelatorios'];
        notificationFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.addEventListener('change', () => this.updateNotificationSetting(fieldId, element.checked));
            }
        });

        // Event listeners para display
        const displayFields = ['themeSelect', 'languageSelect', 'itemsPerPage', 'dateFormat'];
        displayFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.addEventListener('change', () => this.updateDisplaySetting(fieldId, element.value));
            }
        });

        // Event listeners para configurações avançadas
        const advancedFields = ['devMode', 'detailedLogs', 'autoBackup'];
        advancedFields.forEach(fieldId => {
            const element = document.getElementById(fieldId);
            if (element) {
                element.addEventListener('change', () => this.updateAdvancedSetting(fieldId, element.checked));
            }
        });

        // Event listeners para ações
        const exportBtn = document.getElementById('exportSettings');
        const importBtn = document.getElementById('importSettings');
        const resetBtn = document.getElementById('resetSettings');
        const saveBtn = document.getElementById('saveAllSettings');

        if (exportBtn) exportBtn.addEventListener('click', () => this.exportSettings());
        if (importBtn) importBtn.addEventListener('click', () => this.importSettings());
        if (resetBtn) resetBtn.addEventListener('click', () => this.resetSettings());
        if (saveBtn) saveBtn.addEventListener('click', () => this.saveAllSettings());

        // Event listener para alteração de senha
        const changePasswordBtn = document.getElementById('changePasswordBtn');
        if (changePasswordBtn) {
            changePasswordBtn.addEventListener('click', () => this.handlePasswordChange());
        }

        console.log('ConfiguracoesManager: Event listeners configurados');
    }

    updateProfileSetting(field, value) {
        this.settings.profile[field] = value;
        this.saveSettings();
    }

    updateNotificationSetting(field, value) {
        const mapping = {
            'alertInadimplencia': 'inadimplencia',
            'alertReavaliacao': 'reavaliacao',
            'alertDocumentacao': 'documentacao',
            'alertRelatorios': 'relatorios'
        };
        
        const settingKey = mapping[field];
        if (settingKey) {
            this.settings.notifications[settingKey] = value;
            this.saveSettings();
        }
    }

    updateDisplaySetting(field, value) {
        const mapping = {
            'themeSelect': 'theme',
            'languageSelect': 'language',
            'itemsPerPage': 'itemsPerPage',
            'dateFormat': 'dateFormat'
        };
        
        const settingKey = mapping[field];
        if (settingKey) {
            this.settings.display[settingKey] = value;
            this.saveSettings();
            
            // Aplicar tema imediatamente
            if (settingKey === 'theme') {
                this.applyTheme(value);
            }
        }
    }

    updateAdvancedSetting(field, value) {
        this.settings.advanced[field] = value;
        this.saveSettings();
        
        // Aplicar configurações imediatamente
        if (field === 'devMode') {
            this.toggleDevMode(value);
        }
    }

    saveSettings() {
        try {
            localStorage.setItem('finsight-settings', JSON.stringify(this.settings));
            console.log('ConfiguracoesManager: Configurações salvas');
        } catch (error) {
            console.error('ConfiguracoesManager: Erro ao salvar configurações:', error);
        }
    }

    applyTheme(theme) {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(theme);
        
        // Salvar preferência no localStorage
        localStorage.setItem('finsight-theme', theme);
    }

    toggleDevMode(enabled) {
        if (enabled) {
            document.body.classList.add('dev-mode');
            console.log('ConfiguracoesManager: Modo desenvolvedor ativado');
        } else {
            document.body.classList.remove('dev-mode');
            console.log('ConfiguracoesManager: Modo desenvolvedor desativado');
        }
    }

    exportSettings() {
        try {
            const dataStr = JSON.stringify(this.settings, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = 'finsight-settings.json';
            link.click();
            
            console.log('ConfiguracoesManager: Configurações exportadas');
            this.showMessage('Configurações exportadas com sucesso!', 'success');
        } catch (error) {
            console.error('ConfiguracoesManager: Erro ao exportar configurações:', error);
            this.showMessage('Erro ao exportar configurações', 'error');
        }
    }

    importSettings() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const importedSettings = JSON.parse(e.target.result);
                        this.settings = { ...this.settings, ...importedSettings };
                        this.applySettings();
                        this.saveSettings();
                        
                        console.log('ConfiguracoesManager: Configurações importadas');
                        this.showMessage('Configurações importadas com sucesso!', 'success');
                    } catch (error) {
                        console.error('ConfiguracoesManager: Erro ao importar configurações:', error);
                        this.showMessage('Erro ao importar configurações. Arquivo inválido.', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }

    resetSettings() {
        if (confirm('Tem certeza que deseja restaurar as configurações padrão? Todas as configurações personalizadas serão perdidas.')) {
            this.settings = this.getDefaultSettings();
            this.applySettings();
            this.saveSettings();
            
            console.log('ConfiguracoesManager: Configurações restauradas para padrão');
            this.showMessage('Configurações restauradas para padrão!', 'success');
        }
    }

    saveAllSettings() {
        this.saveSettings();
        this.showMessage('Todas as configurações foram salvas!', 'success');
    }

    handlePasswordChange() {
        const currentPassword = document.getElementById('currentPassword')?.value;
        const newPassword = document.getElementById('newPassword')?.value;
        const confirmPassword = document.getElementById('confirmPassword')?.value;

        if (!currentPassword || !newPassword || !confirmPassword) {
            this.showMessage('Todos os campos são obrigatórios', 'error');
            return;
        }

        if (newPassword !== confirmPassword) {
            this.showMessage('As senhas não coincidem', 'error');
            return;
        }

        if (newPassword.length < 6) {
            this.showMessage('A nova senha deve ter pelo menos 6 caracteres', 'error');
            return;
        }

        // Simular alteração de senha
        console.log('ConfiguracoesManager: Alteração de senha solicitada');
        this.showMessage('Senha alterada com sucesso!', 'success');
        
        // Limpar campos
        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';
    }

    showMessage(message, type) {
        // Implementar sistema de toast
        console.log(`${type.toUpperCase()}: ${message}`);
        
        // Fallback para alert
        if (type === 'error') {
            alert(`❌ ${message}`);
        } else {
            alert(`✅ ${message}`);
        }
    }
}

// Exportar para uso global
window.ConfiguracoesManager = ConfiguracoesManager;
console.log('ConfiguracoesManager: Classe exportada para window.ConfiguracoesManager');

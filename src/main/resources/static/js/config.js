/**
 * Configurações do Sistema
 * Centraliza todas as constantes e configurações
 */

console.log('Config: Script carregado, criando configurações...');

const CONFIG = {
    // Configurações da aplicação
    APP: {
        NAME: 'FinSight',
        VERSION: '1.0.0',
        DESCRIPTION: 'Sistema de Análise de Crédito PJ',
        COMPANY: 'Santander'
    },

    // Configurações de autenticação
    AUTH: {
        SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutos
        REMEMBER_ME_DURATION: 7 * 24 * 60 * 60 * 1000, // 7 dias
        MIN_PASSWORD_LENGTH: 6,
        PASSWORD_REQUIREMENTS: {
            requireUppercase: false,
            requireLowercase: false,
            requireNumbers: false,
            requireSpecialChars: false
        }
    },

    // Configurações de UI/UX
    UI: {
        TOAST_DURATION: 3000,
        DEBOUNCE_DELAY: 300,
        THROTTLE_DELAY: 100,
        ANIMATION_DURATION: 200,
        MODAL_Z_INDEX: 50
    },

    // Configurações de dados
    DATA: {
        ITEMS_PER_PAGE: 25,
        MAX_SEARCH_RESULTS: 100,
        CACHE_DURATION: 5 * 60 * 1000, // 5 minutos
        AUTO_REFRESH_INTERVAL: 30 * 1000 // 30 segundos
    },

    // Configurações de validação
    VALIDATION: {
        CNPJ_LENGTH: 14,
        MIN_COMPANY_NAME_LENGTH: 3,
        MAX_COMPANY_NAME_LENGTH: 100,
        MIN_FATURAMENTO: 0,
        MIN_FUNCIONARIOS: 0
    },

    // Configurações de cores para scores
    SCORE_COLORS: {
        EXCELLENT: { min: 800, bg: 'bg-green-100', text: 'text-green-800' },
        GOOD: { min: 700, bg: 'bg-blue-100', text: 'text-blue-800' },
        AVERAGE: { min: 600, bg: 'bg-yellow-100', text: 'text-yellow-800' },
        POOR: { min: 0, bg: 'bg-red-100', text: 'text-red-800' }
    },

    // Configurações de status
    STATUS: {
        CLIENTE: {
            ATIVO: 'Ativo',
            INATIVO: 'Inativo',
            SUSPENSO: 'Suspenso'
        },
        ANALISE: {
            PENDENTE: 'PENDENTE',
            EM_ANALISE: 'EM_ANALISE',
            CONCLUIDO: 'CONCLUIDO'
        },
        RESULTADO: {
            APROVADO: 'APROVADO',
            REPROVADO: 'REPROVADO',
            APROVADO_COM_RESTRICOES: 'APROVADO_COM_RESTRICOES'
        }
    },

    // Configurações de perfis de empresa
    PERFIS_EMPRESA: {
        INICIO: 'Início',
        EXPANSAO: 'Expansão',
        MADURA: 'Madura',
        DECLINIO: 'Declínio'
    },

    // Configurações de setores
    SETORES: {
        TECNOLOGIA: 'Tecnologia',
        INDUSTRIA: 'Indústria',
        VAREJO: 'Varejo',
        CONSTRUCAO: 'Construção',
        AGRONEGOCIO: 'Agronegócio',
        SAUDE: 'Saúde',
        EDUCACAO: 'Educação',
        LOGISTICA: 'Logística'
    },

    // Configurações de regiões
    REGIOES: {
        SUDESTE: 'Sudeste',
        SUL: 'Sul',
        NORDESTE: 'Nordeste',
        CENTRO_OESTE: 'Centro-Oeste',
        NORTE: 'Norte'
    },

    // Configurações de portes
    PORTES: {
        PEQUENA: 'Pequena',
        MEDIA: 'Média',
        GRANDE: 'Grande'
    },

    // Configurações de mensagens
    MESSAGES: {
        SUCCESS: {
            CLIENTE_SAVED: 'Cliente salvo com sucesso!',
            ANALISE_SAVED: 'Análise salva com sucesso!',
            PROFILE_SAVED: 'Perfil salvo com sucesso!',
            PASSWORD_CHANGED: 'Senha alterada com sucesso!'
        },
        ERROR: {
            VALIDATION_FAILED: 'Validação falhou. Verifique os campos.',
            SAVE_FAILED: 'Erro ao salvar. Tente novamente.',
            NETWORK_ERROR: 'Erro de conexão. Verifique sua internet.',
            AUTH_FAILED: 'Falha na autenticação. Tente novamente.'
        },
        WARNING: {
            FIELDS_REQUIRED: 'Por favor, preencha todos os campos obrigatórios.',
            INVALID_CNPJ: 'CNPJ inválido.',
            PASSWORD_MISMATCH: 'As senhas não coincidem.',
            WEAK_PASSWORD: 'Senha muito fraca.'
        },
        INFO: {
            FILTERS_APPLIED: 'Filtros aplicados com sucesso.',
            DATA_UPDATED: 'Dados atualizados.',
            SESSION_EXPIRING: 'Sua sessão expirará em breve.'
        }
    },

    // Configurações de endpoints (para futuras integrações com API)
    API: {
        BASE_URL: '/api',
        ENDPOINTS: {
            AUTH: '/auth',
            CLIENTES: '/clientes',
            ANALISES: '/analises',
            USUARIOS: '/usuarios',
            CONFIGURACOES: '/configuracoes'
        },
        TIMEOUT: 10000, // 10 segundos
        RETRY_ATTEMPTS: 3
    },

    // Configurações de localização
    LOCALE: {
        LANGUAGE: 'pt-BR',
        CURRENCY: 'BRL',
        DATE_FORMAT: 'dd/MM/yyyy',
        TIME_FORMAT: 'HH:mm',
        NUMBER_FORMAT: {
            DECIMALS: 2,
            THOUSANDS_SEPARATOR: '.',
            DECIMAL_SEPARATOR: ','
        }
    },

    // Configurações de desenvolvimento
    DEV: {
        DEBUG_MODE: false,
        LOG_LEVEL: 'info', // debug, info, warn, error
        MOCK_DATA: true,
        PERFORMANCE_MONITORING: false
    }
};

// Funções auxiliares de configuração
const ConfigHelper = {
    /**
     * Obtém configuração aninhada usando notação de ponto
     * @param {string} path - Caminho da configuração (ex: 'UI.TOAST_DURATION')
     * @param {*} defaultValue - Valor padrão se não encontrado
     * @returns {*} Valor da configuração
     */
    get(path, defaultValue = null) {
        const keys = path.split('.');
        let value = CONFIG;
        
        for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
                value = value[key];
            } else {
                return defaultValue;
            }
        }
        
        return value;
    },

    /**
     * Define uma configuração
     * @param {string} path - Caminho da configuração
     * @param {*} value - Valor a ser definido
     */
    set(path, value) {
        const keys = path.split('.');
        let current = CONFIG;
        
        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];
            if (!(key in current) || typeof current[key] !== 'object') {
                current[key] = {};
            }
            current = current[key];
        }
        
        current[keys[keys.length - 1]] = value;
    },

    /**
     * Verifica se uma configuração existe
     * @param {string} path - Caminho da configuração
     * @returns {boolean} True se existe
     */
    has(path) {
        return this.get(path, undefined) !== undefined;
    },

    /**
     * Obtém todas as configurações
     * @returns {object} Objeto com todas as configurações
     */
    getAll() {
        return { ...CONFIG };
    },

    /**
     * Reseta configurações para valores padrão
     */
    reset() {
        // Em produção, isso recarregaria as configurações do servidor
        console.log('Configurações resetadas para valores padrão');
    }
};

// Exportar para uso global
console.log('Config: Exportando configurações para window...');
window.CONFIG = CONFIG;
window.ConfigHelper = ConfigHelper;
console.log('Config: Configurações exportadas com sucesso para window.CONFIG e window.ConfigHelper');

/**
 * Módulo de Utilitários
 * Funções auxiliares e utilitários comuns
 */

console.log('Utils: Script carregado, criando classe Utils...');

class Utils {
    /**
     * Formata um valor monetário para exibição
     * @param {number} value - Valor em centavos ou reais
     * @param {string} currency - Moeda (padrão: BRL)
     * @returns {string} Valor formatado
     */
    static formatCurrency(value, currency = 'BRL') {
        if (typeof value !== 'number') return 'R$ 0,00';
        
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: currency
        }).format(value);
    }

    /**
     * Formata um número para exibição com separadores
     * @param {number} value - Valor numérico
     * @param {number} decimals - Número de casas decimais
     * @returns {string} Número formatado
     */
    static formatNumber(value, decimals = 0) {
        if (typeof value !== 'number') return '0';
        
        return new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    }

    /**
     * Formata uma data para exibição
     * @param {string|Date} date - Data a ser formatada
     * @param {string} format - Formato desejado (short, long, time)
     * @returns {string} Data formatada
     */
    static formatDate(date, format = 'short') {
        if (!date) return '';
        
        const dateObj = new Date(date);
        if (isNaN(dateObj.getTime())) return '';
        
        const options = {
            short: { day: '2-digit', month: '2-digit', year: 'numeric' },
            long: { day: '2-digit', month: 'long', year: 'numeric' },
            time: { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }
        };
        
        return new Intl.DateTimeFormat('pt-BR', options[format] || options.short).format(dateObj);
    }

    /**
     * Valida se um CNPJ é válido
     * @param {string} cnpj - CNPJ a ser validado
     * @returns {boolean} True se válido
     */
    static validateCNPJ(cnpj) {
        if (!cnpj) return false;
        
        // Remove caracteres não numéricos
        const cleanCNPJ = cnpj.replace(/[^\d]/g, '');
        
        if (cleanCNPJ.length !== 14) return false;
        
        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1+$/.test(cleanCNPJ)) return false;
        
        // Validação dos dígitos verificadores
        let sum = 0;
        let weight = 2;
        
        for (let i = 11; i >= 0; i--) {
            sum += parseInt(cleanCNPJ.charAt(i)) * weight;
            weight = weight === 9 ? 2 : weight + 1;
        }
        
        const digit1 = ((sum % 11) < 2) ? 0 : 11 - (sum % 11);
        
        sum = 0;
        weight = 2;
        
        for (let i = 12; i >= 0; i--) {
            sum += parseInt(cleanCNPJ.charAt(i)) * weight;
            weight = weight === 9 ? 2 : weight + 1;
        }
        
        const digit2 = ((sum % 11) < 2) ? 0 : 11 - (sum % 11);
        
        return parseInt(cleanCNPJ.charAt(12)) === digit1 && 
               parseInt(cleanCNPJ.charAt(13)) === digit2;
    }

    /**
     * Valida se um email é válido
     * @param {string} email - Email a ser validado
     * @returns {boolean} True se válido
     */
    static validateEmail(email) {
        if (!email) return false;
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Valida se uma senha atende aos requisitos mínimos
     * @param {string} password - Senha a ser validada
     * @param {object} requirements - Requisitos mínimos
     * @returns {object} Resultado da validação
     */
    static validatePassword(password, requirements = {}) {
        const defaults = {
            minLength: 6,
            requireUppercase: false,
            requireLowercase: false,
            requireNumbers: false,
            requireSpecialChars: false
        };
        
        const config = { ...defaults, ...requirements };
        const errors = [];
        
        if (password.length < config.minLength) {
            errors.push(`A senha deve ter pelo menos ${config.minLength} caracteres`);
        }
        
        if (config.requireUppercase && !/[A-Z]/.test(password)) {
            errors.push('A senha deve conter pelo menos uma letra maiúscula');
        }
        
        if (config.requireLowercase && !/[a-z]/.test(password)) {
            errors.push('A senha deve conter pelo menos uma letra minúscula');
        }
        
        if (config.requireNumbers && !/\d/.test(password)) {
            errors.push('A senha deve conter pelo menos um número');
        }
        
        if (config.requireSpecialChars && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            errors.push('A senha deve conter pelo menos um caractere especial');
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Debounce function para otimizar chamadas de função
     * @param {Function} func - Função a ser executada
     * @param {number} wait - Tempo de espera em ms
     * @returns {Function} Função com debounce
     */
    static debounce(func, wait) {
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

    /**
     * Throttle function para limitar a frequência de execução
     * @param {Function} func - Função a ser executada
     * @param {number} limit - Limite de tempo em ms
     * @returns {Function} Função com throttle
     */
    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Gera um ID único
     * @returns {string} ID único
     */
    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    /**
     * Capitaliza a primeira letra de uma string
     * @param {string} str - String a ser capitalizada
     * @returns {string} String capitalizada
     */
    static capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    /**
     * Trunca uma string se exceder o comprimento máximo
     * @param {string} str - String a ser truncada
     * @param {number} maxLength - Comprimento máximo
     * @param {string} suffix - Sufixo para indicar truncamento
     * @returns {string} String truncada
     */
    static truncate(str, maxLength, suffix = '...') {
        if (!str || str.length <= maxLength) return str;
        return str.substring(0, maxLength) + suffix;
    }

    /**
     * Escapa caracteres HTML para prevenir XSS
     * @param {string} str - String a ser escapada
     * @returns {string} String escapada
     */
    static escapeHtml(str) {
        if (!str) return '';
        
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /**
     * Mostra uma notificação toast
     * @param {string} message - Mensagem a ser exibida
     * @param {string} type - Tipo da notificação (success, error, warning, info)
     * @param {number} duration - Duração em ms
     */
    static showToast(message, type = 'info', duration = 3000) {
        // Criar elemento toast
        const toast = document.createElement('div');
        toast.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 max-w-sm ${this.getToastClasses(type)}`;
        toast.innerHTML = `
            <div class="flex items-center">
                <span class="mr-2">${this.getToastIcon(type)}</span>
                <span class="text-sm font-medium">${message}</span>
            </div>
        `;
        
        // Adicionar ao DOM
        document.body.appendChild(toast);
        
        // Remover após duração
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, duration);
    }

    /**
     * Retorna classes CSS para o tipo de toast
     * @param {string} type - Tipo do toast
     * @returns {string} Classes CSS
     */
    static getToastClasses(type) {
        const classes = {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white',
            warning: 'bg-yellow-500 text-white',
            info: 'bg-blue-500 text-white'
        };
        return classes[type] || classes.info;
    }

    /**
     * Retorna ícone para o tipo de toast
     * @param {string} type - Tipo do toast
     * @returns {string} Ícone
     */
    static getToastIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || icons.info;
    }
}

// Exportar para uso global
console.log('Utils: Exportando classe para window.Utils...');
window.Utils = Utils;
console.log('Utils: Classe exportada com sucesso para window.Utils');

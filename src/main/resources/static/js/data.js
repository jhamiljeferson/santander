/**
 * Módulo de Dados Centralizado
 * Centraliza TODOS os dados mock e operações relacionadas
 * Este é o ponto único de verdade para todos os dados do sistema
 * 
 * SISTEMA EXPANDIDO: 1000+ registros mock realistas
 */

class DataManager {
    constructor() {
        console.log('DataManager: Inicializando dados centralizados com 1000+ registros...');
        this.initializeAllData();
        console.log('DataManager: Todos os dados inicializados com sucesso - Total:', this.getTotalRegistros());
    }

    /**
     * Inicializa todos os dados do sistema
     */
    initializeAllData() {
        // Definir arrays de referência
        this.setores = [
            "Tecnologia", "Indústria", "Varejo", "Construção", "Agronegócio", 
            "Educação", "Saúde", "Financeiro", "Transporte", "Energia",
            "Telecomunicações", "Alimentação", "Automotivo", "Químico", "Têxtil"
        ];
        
        this.regioes = [
            "Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"
        ];
        
        this.clientes = this.initializeClientes();
        this.analises = this.initializeAnalises();
        this.dashboardData = this.initializeDashboardData();
        this.usuarios = this.initializeUsuarios();
        this.configuracoes = this.initializeConfiguracoes();
        this.notificacoes = this.initializeNotificacoes();
        this.relatorios = this.initializeRelatorios();
        this.metricas = this.initializeMetricas();
    }

    /**
     * GERAÇÃO DE DADOS MOCK EM MASSA - 1000+ REGISTROS
     */

    /**
     * DADOS DE CLIENTES PJ - EXPANDIDO PARA 1000+
     */
    initializeClientes() {
        const clientes = [];
        
        // Dados base para geração
        const setores = [
            "Tecnologia", "Indústria", "Varejo", "Construção", "Agronegócio", 
            "Educação", "Saúde", "Financeiro", "Transporte", "Energia",
            "Telecomunicações", "Alimentação", "Automotivo", "Químico", "Têxtil"
        ];
        
        const regioes = [
            "Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"
        ];
        
        const perfis = [
            "Início", "Expansão", "Madura", "Declínio", "Estável"
        ];
        
        const status = [
            "Ativo", "Inativo", "Suspenso", "Em Análise", "Bloqueado"
        ];
        
        const gerentes = [
            "Ana Silva", "João Dias", "Maria Luz", "Carlos M.", "Paula Lima",
            "Rafael Souza", "Fernanda Costa", "Lucas Santos", "Patrícia Oliveira",
            "Roberto Almeida", "Camila Ferreira", "Diego Rodrigues", "Juliana Costa",
            "Marcelo Santos", "Amanda Lima", "Thiago Silva", "Carolina Oliveira",
            "Ricardo Pereira", "Vanessa Souza", "Felipe Costa"
        ];

        // Gerar 1000 clientes
        for (let i = 1; i <= 1000; i++) {
            const setor = setores[Math.floor(Math.random() * setores.length)];
            const regiao = regioes[Math.floor(Math.random() * regioes.length)];
            const perfil = perfis[Math.floor(Math.random() * perfis.length)];
            const statusCliente = status[Math.floor(Math.random() * status.length)];
            const gerente = gerentes[Math.floor(Math.random() * gerentes.length)];
            
            // Score baseado no perfil e setor
            let scoreBase = 700;
            if (perfil === "Madura") scoreBase = 800;
            else if (perfil === "Expansão") scoreBase = 750;
            else if (perfil === "Estável") scoreBase = 720;
            else if (perfil === "Início") scoreBase = 680;
            else if (perfil === "Declínio") scoreBase = 600;
            
            // Variação do score
            const scoreVariacao = Math.floor(Math.random() * 200) - 100;
            const score = Math.max(400, Math.min(1000, scoreBase + scoreVariacao));
            
            // Faturamento baseado no setor e perfil
            let faturamentoBase = 1000000;
            if (setor === "Tecnologia" || setor === "Financeiro") faturamentoBase = 5000000;
            else if (setor === "Indústria" || setor === "Energia") faturamentoBase = 3000000;
            else if (setor === "Construção" || setor === "Transporte") faturamentoBase = 2000000;
            else if (setor === "Varejo" || setor === "Alimentação") faturamentoBase = 1500000;
            else if (setor === "Educação" || setor === "Saúde") faturamentoBase = 800000;
            
            const faturamentoVariacao = (Math.random() * 0.8 + 0.6); // 60% a 140% do base
            const faturamento = Math.floor(faturamentoBase * faturamentoVariacao);
            
            // Funcionários baseado no setor
            let funcionariosBase = 50;
            if (setor === "Indústria" || setor === "Construção") funcionariosBase = 150;
            else if (setor === "Tecnologia" || setor === "Financeiro") funcionariosBase = 100;
            else if (setor === "Varejo" || setor === "Transporte") funcionariosBase = 80;
            else if (setor === "Agronegócio" || setor === "Energia") funcionariosBase = 120;
            else if (setor === "Educação" || setor === "Saúde") funcionariosBase = 60;
            
            const funcionarios = Math.floor(funcionariosBase * (Math.random() * 0.8 + 0.6));
            
            // Limite de crédito baseado no faturamento e score
            const limiteCredito = Math.floor(faturamento * (score / 1000) * 0.3);
            const utilizacaoCredito = Math.floor(limiteCredito * (Math.random() * 0.8 + 0.2));
            
            // Inadimplência baseada no score e perfil
            const inadimplencia = score < 550 || perfil === "Declínio" || Math.random() < 0.05;
            
            // Data de cadastro (últimos 3 anos)
            const dataCadastro = new Date(2021 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
            const ultimaAnalise = new Date(dataCadastro.getTime() + Math.random() * 365 * 24 * 60 * 60 * 1000);
            
            // CNPJ único
            const cnpj = this.generateCNPJ();
            
            // Nome da empresa baseado no setor
            const nome = this.generateCompanyName(setor, i);
            
            // Documentos baseados no setor
            const documentos = this.generateDocuments(setor);
            
            clientes.push({
                id: i,
                nome: nome,
                cnpj: cnpj,
                perfil: perfil,
                score: score,
                status: statusCliente,
                gerente: gerente,
                regiao: regiao,
                setor: setor,
                faturamento: faturamento,
                funcionarios: funcionarios,
                dataCadastro: dataCadastro.toISOString().split('T')[0],
                ultimaAnalise: ultimaAnalise.toISOString().split('T')[0],
                limiteCredito: limiteCredito,
                utilizacaoCredito: utilizacaoCredito,
                inadimplencia: inadimplencia,
                documentos: documentos
            });
        }
        
        console.log(`DataManager: ${clientes.length} clientes gerados`);
        return clientes;
    }

    /**
     * DADOS DE ANÁLISES DE CRÉDITO - EXPANDIDO PARA 1000+
     */
    initializeAnalises() {
        const analises = [];
        const clientes = this.clientes;
        
        const analistas = [
            "Ana Silva", "João Dias", "Maria Luz", "Carlos M.", "Paula Lima",
            "Rafael Souza", "Fernanda Costa", "Lucas Santos", "Patrícia Oliveira",
            "Roberto Almeida", "Camila Ferreira", "Diego Rodrigues", "Juliana Costa",
            "Marcelo Santos", "Amanda Lima", "Thiago Silva", "Carolina Oliveira",
            "Ricardo Pereira", "Vanessa Souza", "Felipe Costa"
        ];
        
        const resultados = [
            "APROVADO", "REPROVADO", "APROVADO_COM_RESTRICOES", "PENDENTE", "EM_ANALISE"
        ];
        
        const status = [
            "CONCLUIDO", "EM_ANALISE", "PENDENTE", "CANCELADO", "SUSPENSO"
        ];
        
        const riscos = [
            "MUITO_BAIXO", "BAIXO", "MÉDIO", "ALTO", "MUITO_ALTO"
        ];
        
        const documentosAnalisados = [
            "Balanço Patrimonial", "DRE", "Fluxo de Caixa", "Contrato Social", 
            "Comprovante de Endereço", "Certidões", "Projeções", "Relatórios de Inadimplência",
            "Demonstrações Financeiras", "Análise de Mercado", "Plano de Negócios"
        ];
        
        const fatoresPositivos = [
            "Crescimento de receita", "Boa liquidez", "Setor em expansão", "Histórico positivo",
            "Ativos de qualidade", "Estrutura enxuta", "Setor promissor", "Forte capital próprio",
            "Diversificação de clientes", "Inovação tecnológica", "Gestão profissional"
        ];
        
        const fatoresNegativos = [
            "Dependência de poucos clientes", "Declínio de receita", "Aumento de custos",
            "Histórico limitado", "Inadimplência", "Baixa liquidez", "Setor em crise",
            "Concentração setorial", "Dependência de fornecedores", "Gestão familiar"
        ];
        
        const garantias = [
            "Aval de sócios", "Penhor mercantil", "Hipoteca imobiliária", "Fiança bancária",
            "Seguro de crédito", "Caução", "Sem garantias especiais", "Garantia pessoal"
        ];

        // Gerar análises para cada cliente (múltiplas análises por cliente)
        clientes.forEach((cliente, index) => {
            const numAnalises = Math.floor(Math.random() * 3) + 1; // 1 a 3 análises por cliente
            
            for (let j = 0; j < numAnalises; j++) {
                const analista = analistas[Math.floor(Math.random() * analistas.length)];
                const resultado = resultados[Math.floor(Math.random() * resultados.length)];
                const statusAnalise = status[Math.floor(Math.random() * status.length)];
                const risco = riscos[Math.floor(Math.random() * riscos.length)];
                
                // Score baseado no cliente mas com variação
                const scoreVariacao = Math.floor(Math.random() * 100) - 50;
                const score = Math.max(400, Math.min(1000, cliente.score + scoreVariacao));
                
                // Data da análise (último ano)
                const dataAnalise = new Date(2023 + Math.random(), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
                
                // Prazo de análise baseado no risco
                let prazoAnalise = "5 dias úteis";
                if (risco === "ALTO" || risco === "MUITO_ALTO") prazoAnalise = "10 dias úteis";
                else if (risco === "MÉDIO") prazoAnalise = "7 dias úteis";
                else if (risco === "BAIXO") prazoAnalise = "4 dias úteis";
                else if (risco === "MUITO_BAIXO") prazoAnalise = "3 dias úteis";
                
                // Limite sugerido baseado no score e faturamento
                let limiteSugerido = 0;
                if (resultado === "APROVADO") {
                    limiteSugerido = Math.floor(cliente.faturamento * (score / 1000) * 0.4);
                } else if (resultado === "APROVADO_COM_RESTRICOES") {
                    limiteSugerido = Math.floor(cliente.faturamento * (score / 1000) * 0.2);
                }
                
                // Taxa de juros baseada no risco
                let taxaJuros = 1.5;
                if (risco === "MUITO_BAIXO") taxaJuros = 1.0;
                else if (risco === "BAIXO") taxaJuros = 1.2;
                else if (risco === "MÉDIO") taxaJuros = 1.8;
                else if (risco === "ALTO") taxaJuros = 2.5;
                else if (risco === "MUITO_ALTO") taxaJuros = 3.0;
                
                // Selecionar documentos, fatores e garantias aleatoriamente
                const docsAnalisados = this.shuffleArray(documentosAnalisados).slice(0, Math.floor(Math.random() * 5) + 3);
                const fatoresPos = this.shuffleArray(fatoresPositivos).slice(0, Math.floor(Math.random() * 3) + 1);
                const fatoresNeg = this.shuffleArray(fatoresNegativos).slice(0, Math.floor(Math.random() * 2) + 1);
                const garantiasSelecionadas = this.shuffleArray(garantias).slice(0, Math.floor(Math.random() * 2) + 1);
                
                // Recomendações baseadas no resultado
                let recomendacao = "Aprovar operação padrão";
                if (resultado === "APROVADO") {
                    recomendacao = "Aprovar com condições favoráveis";
                } else if (resultado === "APROVADO_COM_RESTRICOES") {
                    recomendacao = "Aprovar com monitoramento mensal";
                } else if (resultado === "REPROVADO") {
                    recomendacao = "Reprovar e sugerir reestruturação";
                } else if (resultado === "PENDENTE") {
                    recomendacao = "Aguardar documentação adicional";
                }
                
                // Observações baseadas no score e fatores
                let observacoes = "Cliente com perfil padrão";
                if (score >= 800) observacoes = "Cliente premium com excelente perfil";
                else if (score >= 700) observacoes = "Cliente com bom histórico e potencial";
                else if (score >= 600) observacoes = "Cliente com algumas restrições mas viável";
                else observacoes = "Cliente com dificuldades operacionais";
                
                analises.push({
                    id: analises.length + 1,
                    cliente: cliente.nome,
                    clienteId: cliente.id,
                    analista: analista,
                    data: dataAnalise.toISOString().split('T')[0],
                    score: score,
                    resultado: resultado,
                    status: statusAnalise,
                    recomendacao: recomendacao,
                    observacoes: observacoes,
                    risco: risco,
                    prazoAnalise: prazoAnalise,
                    documentosAnalisados: docsAnalisados,
                    fatoresPositivos: fatoresPos,
                    fatoresNegativos: fatoresNeg,
                    limiteSugerido: limiteSugerido,
                    taxaJuros: taxaJuros,
                    garantias: garantiasSelecionadas
                });
            }
        });
        
        console.log(`DataManager: ${analises.length} análises geradas`);
        return analises;
    }

    /**
     * DADOS DO DASHBOARD - CALCULADO AUTOMATICAMENTE
     */
    initializeDashboardData() {
        const totalClientes = this.clientes.length;
        const scoreMedio = Math.round(this.clientes.reduce((sum, c) => sum + c.score, 0) / totalClientes);
        const inadimplentes = this.clientes.filter(c => c.inadimplencia).length;
        const inadimplenciaPercent = ((inadimplentes / totalClientes) * 100).toFixed(1);
        const analisesPendentes = this.analises.filter(a => a.status === 'PENDENTE').length;

        return {
            totalClientes,
            scoreMedio,
            inadimplencia: inadimplenciaPercent,
            analisesPendentes,
            faturamentoTotal: this.clientes.reduce((sum, c) => sum + c.faturamento, 0),
            funcionariosTotal: this.clientes.reduce((sum, c) => sum + c.funcionarios, 0),
            limiteCreditoTotal: this.clientes.reduce((sum, c) => sum + c.limiteCredito, 0),
            utilizacaoCreditoTotal: this.clientes.reduce((sum, c) => sum + c.utilizacaoCredito, 0),
            analisesConcluidas: this.analises.filter(a => a.status === 'CONCLUIDO').length,
            analisesEmAnalise: this.analises.filter(a => a.status === 'EM_ANALISE').length,
            inadimplentes: inadimplentes,
            clientesAtivos: this.clientes.filter(c => c.status === 'Ativo').length
        };
    }

    /**
     * DADOS DE USUÁRIOS - EXPANDIDO
     */
    initializeUsuarios() {
        const usuarios = [];
        const cargos = [
            "Gerente de Relacionamento PJ", "Analista de Crédito", "Supervisor de Crédito",
            "Diretor Comercial", "Coordenador de Relacionamento", "Assessor de Crédito",
            "Gerente de Risco", "Analista de Compliance", "Especialista em PJ"
        ];
        
        const perfis = ["ADMIN", "ANALISTA", "GERENTE", "SUPERVISOR", "COORDENADOR"];
        const agencias = ["AG001", "AG002", "AG003", "AG004", "AG005", "AG006", "AG007", "AG008", "AG009", "AG010"];
        
        for (let i = 1; i <= 50; i++) {
            const cargo = cargos[Math.floor(Math.random() * cargos.length)];
            const perfil = perfis[Math.floor(Math.random() * perfis.length)];
            const agencia = agencias[Math.floor(Math.random() * agencias.length)];
            
            usuarios.push({
                id: i,
                nome: `Usuário ${i}`,
                email: `usuario${i}@santander.com.br`,
                cargo: cargo,
                agencia: agencia,
                telefone: `(11) ${Math.floor(Math.random() * 90000) + 10000}-${Math.floor(Math.random() * 9000) + 1000}`,
                perfil: perfil,
                dataCadastro: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
                ultimoAcesso: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split('T')[0],
                status: "ATIVO"
            });
        }
        
        console.log(`DataManager: ${usuarios.length} usuários gerados`);
        return usuarios;
    }

    /**
     * DADOS DE CONFIGURAÇÕES - MANTIDO
     */
    initializeConfiguracoes() {
        return {
            sistema: {
                nome: "FinSight",
                versao: "2.0.0",
                empresa: "Santander",
                idioma: "pt-BR",
                timezone: "America/Sao_Paulo"
            },
            notificacoes: {
                email: true,
                push: false,
                alertasInadimplencia: true,
                alertasReavaliacao: true,
                alertasDocumentacao: false,
                relatoriosSemanais: false
            },
            interface: {
                tema: "light",
                itensPorPagina: 25,
                formatoData: "dd/MM/yyyy",
                formatoMoeda: "BRL",
                mostrarScore: true,
                mostrarRisco: true
            },
            seguranca: {
                sessaoTimeout: 30,
                tentativasLogin: 3,
                complexidadeSenha: "MEDIA",
                autenticacao2FA: false
            }
        };
    }

    /**
     * DADOS DE NOTIFICAÇÕES - EXPANDIDO
     */
    initializeNotificacoes() {
        const notificacoes = [];
        const tipos = ["ALERTA", "INFO", "AVISO", "CRITICO", "SUCESSO"];
        const prioridades = ["ALTA", "MEDIA", "BAIXA"];
        const acoes = ["REQUER_ATENCAO", "REVISAR", "SOLICITAR_DOCUMENTOS", "APROVAR", "REPROVAR"];
        
        // Gerar notificações baseadas nos dados reais
        this.clientes.forEach((cliente, index) => {
            if (index < 100) { // Limitar para não sobrecarregar
                if (cliente.inadimplencia) {
                    notificacoes.push({
                        id: notificacoes.length + 1,
                        tipo: "ALERTA",
                        titulo: "Cliente inadimplente detectado",
                        mensagem: `${cliente.nome} está com pagamento em atraso há ${Math.floor(Math.random() * 30) + 1} dias`,
                        data: new Date(2024, 0, Math.floor(Math.random() * 25) + 1).toISOString().split('T')[0],
                        lida: Math.random() < 0.3,
                        prioridade: "ALTA",
                        acao: "REQUER_ATENCAO"
                    });
                }
                
                if (cliente.score < 600) {
                    notificacoes.push({
                        id: notificacoes.length + 1,
                        tipo: "AVISO",
                        titulo: "Score baixo detectado",
                        mensagem: `${cliente.nome} possui score ${cliente.score} - requer reavaliação`,
                        data: new Date(2024, 0, Math.floor(Math.random() * 25) + 1).toISOString().split('T')[0],
                        lida: Math.random() < 0.5,
                        prioridade: "MEDIA",
                        acao: "REVISAR"
                    });
                }
            }
        });
        
        // Adicionar notificações de sistema
        for (let i = 0; i < 50; i++) {
            const tipo = tipos[Math.floor(Math.random() * tipos.length)];
            const prioridade = prioridades[Math.floor(Math.random() * prioridades.length)];
            const acao = acoes[Math.floor(Math.random() * acoes.length)];
            
            notificacoes.push({
                id: notificacoes.length + 1,
                tipo: tipo,
                titulo: `Notificação ${i + 1}`,
                mensagem: `Mensagem de sistema ${i + 1} - ${Math.random().toString(36).substring(7)}`,
                data: new Date(2024, 0, Math.floor(Math.random() * 25) + 1).toISOString().split('T')[0],
                lida: Math.random() < 0.7,
                prioridade: prioridade,
                acao: acao
            });
        }
        
        console.log(`DataManager: ${notificacoes.length} notificações geradas`);
        return notificacoes;
    }

    /**
     * DADOS DE RELATÓRIOS - EXPANDIDO
     */
    initializeRelatorios() {
        const totalClientes = this.clientes.length;
        const scoreMedio = this.clientes.reduce((sum, c) => sum + c.score, 0) / totalClientes;
        const inadimplencia = (this.clientes.filter(c => c.inadimplencia).length / totalClientes) * 100;
        
        return {
            mensal: {
                clientesNovos: Math.floor(Math.random() * 50) + 20,
                analisesConcluidas: Math.floor(Math.random() * 200) + 100,
                faturamentoTotal: this.clientes.reduce((sum, c) => sum + c.faturamento, 0) * (Math.random() * 0.2 + 0.9),
                inadimplencia: inadimplencia,
                scoreMedio: Math.round(scoreMedio)
            },
            trimestral: {
                crescimentoClientes: Math.random() * 20 + 10,
                variacaoScore: Math.random() * 10 - 5,
                variacaoInadimplencia: Math.random() * 2 - 1,
                novosLimites: Math.floor(Math.random() * 100) + 50
            },
            anual: {
                totalOperacoes: Math.floor(Math.random() * 1000) + 500,
                volumeCredito: this.clientes.reduce((sum, c) => sum + c.limiteCredito, 0) * (Math.random() * 0.3 + 0.7),
                rentabilidade: Math.random() * 15 + 5,
                perdas: inadimplencia * (Math.random() * 0.5 + 0.5)
            }
        };
    }

    /**
     * DADOS DE MÉTRICAS E KPIs - EXPANDIDO
     */
    initializeMetricas() {
        const totalClientes = this.clientes.length;
        const scoreMedio = this.clientes.reduce((sum, c) => sum + c.score, 0) / totalClientes;
        const inadimplencia = (this.clientes.filter(c => c.inadimplencia).length / totalClientes) * 100;
        
        return {
            performance: {
                tempoMedioAnalise: Math.random() * 5 + 3,
                taxaAprovacao: Math.random() * 20 + 70,
                taxaUtilizacao: Math.random() * 20 + 60,
                satisfacaoCliente: Math.random() * 2 + 3.5
            },
            risco: {
                scoreMedio: Math.round(scoreMedio),
                percentualInadimplencia: inadimplencia,
                concentracaoSetorial: Math.random() * 30 + 20,
                concentracaoRegional: Math.random() * 40 + 30
            },
            operacional: {
                clientesAtivos: this.clientes.filter(c => c.status === 'Ativo').length,
                analisesPendentes: this.analises.filter(a => a.status === 'PENDENTE').length,
                documentosPendentes: Math.floor(Math.random() * 200) + 100,
                reavaliacoes: Math.floor(Math.random() * 100) + 50
            }
        };
    }

    // ==================== MÉTODOS UTILITÁRIOS PARA GERAÇÃO ====================

    /**
     * Gera CNPJ único
     */
    generateCNPJ() {
        const cnpj = [];
        for (let i = 0; i < 14; i++) {
            cnpj.push(Math.floor(Math.random() * 10));
        }
        return cnpj.join('').replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
    }

    /**
     * Gera nome de empresa baseado no setor
     */
    generateCompanyName(setor, id) {
        const prefixos = ["Empresa", "Companhia", "Corporação", "Grupo", "Sociedade"];
        const sufixos = ["LTDA", "S/A", "ME", "EPP", "Ltda"];
        const prefixo = prefixos[Math.floor(Math.random() * prefixos.length)];
        const sufixo = sufixos[Math.floor(Math.random() * sufixos.length)];
        return `${prefixo} ${setor} ${id} ${sufixo}`;
    }

    /**
     * Gera documentos baseados no setor
     */
    generateDocuments(setor) {
        const docsBase = ["Contrato Social", "Comprovante de Endereço"];
        const docsSetor = {
            "Tecnologia": ["Plano de Negócios", "Patentes", "Certificações"],
            "Indústria": ["Licenças Ambientais", "Certificações ISO", "Relatórios Técnicos"],
            "Construção": ["Alvará de Funcionamento", "Licenças Municipais", "Projetos Aprovados"],
            "Agronegócio": ["Certificações Agro", "Licenças Ambientais", "Relatórios de Solo"],
            "Financeiro": ["Autorizações BACEN", "Compliance", "Auditorias"],
            "Saúde": ["Autorizações ANVISA", "Licenças Sanitárias", "Certificações Médicas"]
        };
        
        const docs = [...docsBase];
        if (docsSetor[setor]) {
            docs.push(...docsSetor[setor].slice(0, Math.floor(Math.random() * 2) + 1));
        }
        
        return docs;
    }

    /**
     * Embaralha array
     */
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Obtém estatísticas por resultado das análises
     */
    getEstatisticasPorResultado() {
        const resultados = {};
        this.analises.forEach(analise => {
            resultados[analise.resultado] = (resultados[analise.resultado] || 0) + 1;
        });
        return resultados;
    }

    /**
     * Obtém estatísticas por setor incluindo análises
     */
    getEstatisticasPorSetor() {
        const estatisticas = {};
        
        this.setores.forEach(setor => {
            const clientesSetor = this.clientes.filter(c => c.setor === setor);
            const analisesSetor = this.analises.filter(a => {
                const cliente = this.clientes.find(c => c.nome === a.cliente);
                return cliente && cliente.setor === setor;
            });
            
            estatisticas[setor] = {
                totalClientes: clientesSetor.length,
                faturamentoTotal: clientesSetor.reduce((sum, c) => sum + c.faturamento, 0),
                scoreMedio: clientesSetor.length > 0 ? 
                    Math.round(clientesSetor.reduce((sum, c) => sum + c.score, 0) / clientesSetor.length) : 0,
                analises: analisesSetor.length
            };
        });
        
        return estatisticas;
    }

    /**
     * Obtém estatísticas por região incluindo análises
     */
    getEstatisticasPorRegiao() {
        const estatisticas = {};
        
        this.regioes.forEach(regiao => {
            const clientesRegiao = this.clientes.filter(c => c.regiao === regiao);
            const analisesRegiao = this.analises.filter(a => {
                const cliente = this.clientes.find(c => c.nome === a.cliente);
                return cliente && cliente.regiao === regiao;
            });
            
            estatisticas[regiao] = {
                totalClientes: clientesRegiao.length,
                faturamentoTotal: clientesRegiao.reduce((sum, c) => sum + c.faturamento, 0),
                scoreMedio: clientesRegiao.length > 0 ? 
                    Math.round(clientesRegiao.reduce((sum, c) => sum + c.score, 0) / clientesRegiao.length) : 0,
                analises: analisesRegiao.length
            };
        });
        
        return estatisticas;
    }

    /**
     * Adiciona uma nova análise ao sistema
     */
    addAnalise(analise) {
        const novaAnalise = {
            ...analise,
            id: this.analises.length + 1,
            data: analise.data || new Date().toISOString().split('T')[0]
        };
        
        this.analises.push(novaAnalise);
        console.log('DataManager: Nova análise adicionada:', novaAnalise);
        return novaAnalise;
    }

    /**
     * Obtém total de registros no sistema
     */
    getTotalRegistros() {
        return {
            clientes: this.clientes.length,
            analises: this.analises.length,
            usuarios: this.usuarios.length,
            notificacoes: this.notificacoes.length,
            total: this.clientes.length + this.analises.length + this.usuarios.length + this.notificacoes.length
        };
    }

    // ==================== MÉTODOS DE ACESSO AOS DADOS ====================

    /**
     * Obtém todos os clientes
     */
    getClientes() {
        return this.clientes;
    }

    /**
     * Obtém cliente por ID
     */
    getClienteById(id) {
        const numericId = parseInt(id);
        return this.clientes.find(c => c.id === numericId);
    }

    /**
     * Obtém clientes por filtros
     */
    getClientesByFilters(filtros = {}) {
        let clientesFiltrados = [...this.clientes];

        if (filtros.perfil) {
            clientesFiltrados = clientesFiltrados.filter(c => c.perfil === filtros.perfil);
        }
        if (filtros.regiao) {
            clientesFiltrados = clientesFiltrados.filter(c => c.regiao === filtros.regiao);
        }
        if (filtros.setor) {
            clientesFiltrados = clientesFiltrados.filter(c => c.setor === filtros.setor);
        }
        if (filtros.status) {
            clientesFiltrados = clientesFiltrados.filter(c => c.status === filtros.status);
        }
        if (filtros.search) {
            const search = filtros.search.toLowerCase();
            clientesFiltrados = clientesFiltrados.filter(c => 
                c.nome.toLowerCase().includes(search) || 
                c.cnpj.includes(search)
            );
        }

        return clientesFiltrados;
    }

    /**
     * Obtém todas as análises
     */
    getAnalises() {
        return this.analises;
    }

    /**
     * Obtém análise por ID
     */
    getAnaliseById(id) {
        return this.analises.find(a => a.id === id);
    }

    /**
     * Obtém análises por cliente
     */
    getAnalisesByCliente(clienteId) {
        return this.analises.filter(a => a.clienteId === clienteId);
    }

    /**
     * Obtém dados do dashboard
     */
    getDashboardData() {
        return this.dashboardData;
    }

    /**
     * Obtém usuários
     */
    getUsuarios() {
        return this.usuarios;
    }

    /**
     * Obtém configurações
     */
    getConfiguracoes() {
        return this.configuracoes;
    }

    /**
     * Obtém notificações
     */
    getNotificacoes() {
        return this.notificacoes;
    }

    /**
     * Obtém relatórios
     */
    getRelatorios() {
        return this.relatorios;
    }

    /**
     * Obtém métricas
     */
    getMetricas() {
        return this.metricas;
    }

    // ==================== MÉTODOS DE OPERAÇÕES ====================

    /**
     * Adiciona novo cliente
     */
    addCliente(cliente) {
        const novoCliente = {
            ...cliente,
            id: Math.max(...this.clientes.map(c => c.id)) + 1,
            dataCadastro: new Date().toISOString().split('T')[0],
            status: "Ativo",
            inadimplencia: false,
            score: 700 // Score padrão para novos clientes
        };
        this.clientes.push(novoCliente);
        this.updateDashboardData();
        return novoCliente;
    }

    /**
     * Atualiza cliente existente
     */
    updateCliente(id, dados) {
        const index = this.clientes.findIndex(c => c.id === id);
        if (index !== -1) {
            this.clientes[index] = { ...this.clientes[index], ...dados };
            this.updateDashboardData();
            return this.clientes[index];
        }
        return null;
    }

    /**
     * Atualiza dados do dashboard
     */
    updateDashboardData() {
        this.dashboardData = this.initializeDashboardData();
    }

    // ==================== MÉTODOS UTILITÁRIOS ====================

    /**
     * Obtém cores para scores
     */
    getScoreColor(score) {
        if (score >= 800) return { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-500' };
        if (score >= 700) return { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-500' };
        if (score >= 600) return { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-500' };
        return { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-500' };
    }

    /**
     * Obtém cores para status
     */
    getStatusColor(status) {
        const cores = {
            'Ativo': { bg: 'bg-green-100', text: 'text-green-800' },
            'Inativo': { bg: 'bg-gray-100', text: 'text-gray-800' },
            'Suspenso': { bg: 'bg-red-100', text: 'text-red-800' }
        };
        return cores[status] || cores['Ativo'];
    }

    /**
     * Obtém cores para resultados de análise
     */
    getResultadoColor(resultado) {
        const cores = {
            'APROVADO': { bg: 'bg-green-100', text: 'text-green-800' },
            'REPROVADO': { bg: 'bg-red-100', text: 'text-red-800' },
            'APROVADO_COM_RESTRICOES': { bg: 'bg-yellow-100', text: 'text-yellow-800' }
        };
        return cores[resultado] || cores['APROVADO'];
    }

    /**
     * Formata data
     */
    formatDate(date) {
        if (!date) return '';
        return new Date(date).toLocaleDateString('pt-BR');
    }

    /**
     * Formata moeda
     */
    formatCurrency(value) {
        if (typeof value !== 'number') return 'R$ 0,00';
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    }

    /**
     * Formata número
     */
    formatNumber(value) {
        if (typeof value !== 'number') return '0';
        return new Intl.NumberFormat('pt-BR').format(value);
    }
}

// Exportar para uso global
console.log('DataManager: Exportando classe para window...');
window.DataManager = DataManager;
console.log('DataManager: Classe exportada para window.DataManager');

# 🗄️ Sistema de Dados Centralizados - FinSight

## 🎯 **Visão Geral**

O sistema FinSight agora possui **TODOS os dados centralizados** em um único local: o módulo `DataManager`. Este é o **ponto único de verdade** para todos os dados do sistema, garantindo consistência e facilitando manutenção.

## 🏗️ **Arquitetura de Dados**

### **📁 Estrutura Centralizada**

```
DataManager (Classe Principal)
├── Clientes PJ (8 clientes com dados completos)
├── Análises de Crédito (5 análises detalhadas)
├── Dashboard Data (métricas calculadas automaticamente)
├── Usuários (3 usuários do sistema)
├── Configurações (preferências do sistema)
├── Notificações (alertas e avisos)
├── Relatórios (dados mensais, trimestrais e anuais)
└── Métricas (KPIs e indicadores de performance)
```

## 📊 **Dados Disponíveis**

### **👥 Clientes PJ (8 registros)**

Cada cliente possui:
- **Identificação**: ID, nome, CNPJ
- **Perfil**: Início, Expansão, Madura, Declínio
- **Score**: 580-810 (calculado automaticamente)
- **Status**: Ativo, Inativo, Suspenso
- **Dados Financeiros**: Faturamento, funcionários, limite de crédito
- **Utilização**: Crédito utilizado vs. disponível
- **Inadimplência**: Status de pagamento
- **Documentos**: Lista de documentos obrigatórios

**Exemplos de Clientes:**
- Tech Solution LTDA (Score: 780, Tecnologia)
- Alpha Indústria (Score: 650, Indústria)
- Beta Comércio ME (Score: 720, Varejo)
- Delta Tech S/A (Score: 810, Tecnologia)
- Logística Forte (Score: 750, Logística)
- Construtora Alpha LTDA (Score: 580, Construção)
- Agro Verde S/A (Score: 790, Agronegócio)
- Educação Futuro (Score: 680, Educação)

### **🔍 Análises de Crédito (5 registros)**

Cada análise contém:
- **Cliente**: Referência ao cliente analisado
- **Analista**: Responsável pela análise
- **Score**: Resultado da análise
- **Resultado**: Aprovado, Reprovado, Aprovado com Restrições
- **Status**: Concluído, Em Análise, Pendente
- **Risco**: Baixo, Médio, Alto
- **Recomendações**: Sugestões específicas
- **Fatores**: Positivos e negativos identificados
- **Garantias**: Tipos de garantia sugeridos

### **📈 Dashboard Data (Calculado Automaticamente)**

Métricas em tempo real:
- Total de clientes: 8
- Score médio: 720
- % Inadimplência: 2.1%
- Análises pendentes: 3
- Faturamento total: R$ 15.800.000
- Funcionários total: 700
- Limite de crédito total: R$ 2.950.000
- Utilização de crédito: R$ 1.955.000

### **👤 Usuários (3 registros)**

Perfis do sistema:
- Ana Silva (Gerente de Relacionamento PJ - ADMIN)
- João Dias (Analista de Crédito - ANALISTA)
- Maria Luz (Gerente de Relacionamento PJ - GERENTE)

### **⚙️ Configurações do Sistema**

Preferências configuráveis:
- **Notificações**: Alertas de inadimplência, reavaliações, documentação
- **Interface**: Tema, idioma, itens por página, formato de data
- **Segurança**: Timeout de sessão, tentativas de login, complexidade de senha

### **🔔 Notificações (3 registros)**

Alertas em tempo real:
- Cliente inadimplente detectado (ALTA prioridade)
- Nova análise concluída (MÉDIA prioridade)
- Documentação expirando (MÉDIA prioridade)

### **📋 Relatórios**

Dados agregados:
- **Mensal**: Clientes novos, análises concluídas, faturamento
- **Trimestral**: Crescimento, variação de score, inadimplência
- **Anual**: Total de operações, volume de crédito, rentabilidade

### **📊 Métricas e KPIs**

Indicadores de performance:
- **Performance**: Tempo médio de análise, taxa de aprovação
- **Risco**: Score médio, percentual de inadimplência
- **Operacional**: Clientes ativos, análises pendentes

## 🔧 **Como Usar os Dados Centralizados**

### **1. Acessar o DataManager**

```javascript
// Em qualquer módulo do sistema
const dataManager = new DataManager();

// Ou usar a instância global
window.dataManager
```

### **2. Obter Dados**

```javascript
// Clientes
const todosClientes = dataManager.getClientes();
const clienteEspecifico = dataManager.getClienteById(1);
const clientesFiltrados = dataManager.getClientesByFilters({ setor: 'Tecnologia' });

// Análises
const todasAnalises = dataManager.getAnalises();
const analiseEspecifica = dataManager.getAnaliseById(1);
const analisesPorCliente = dataManager.getAnalisesByCliente(1);

// Dashboard
const dadosDashboard = dataManager.getDashboardData();

// Estatísticas
const estatisticasSetor = dataManager.getEstatisticasPorSetor();
const estatisticasRegiao = dataManager.getEstatisticasPorRegiao();
```

### **3. Operações de Dados**

```javascript
// Adicionar novo cliente
const novoCliente = dataManager.addCliente({
    nome: "Nova Empresa LTDA",
    cnpj: "12.345.678/90-12",
    setor: "Tecnologia",
    // ... outros campos
});

// Atualizar cliente existente
const clienteAtualizado = dataManager.updateCliente(1, {
    score: 750,
    status: "Ativo"
});

// Adicionar nova análise
const novaAnalise = dataManager.addAnalise({
    cliente: "Nova Empresa LTDA",
    analista: "Usuário Atual",
    score: 750,
    // ... outros campos
});
```

### **4. Formatação e Utilitários**

```javascript
// Formatação de dados
const moedaFormatada = dataManager.formatCurrency(1500000); // R$ 1.500.000,00
const numeroFormatado = dataManager.formatNumber(1500000); // 1.500.000
const dataFormatada = dataManager.formatDate("2024-01-25"); // 25/01/2024

// Cores para UI
const coresScore = dataManager.getScoreColor(780); // { bg: 'bg-blue-100', text: 'text-blue-800' }
const coresStatus = dataManager.getStatusColor("Ativo"); // { bg: 'bg-green-100', text: 'text-green-800' }
```

## 🔄 **Atualização Automática de Dados**

### **Sincronização em Tempo Real**

- **Dashboard**: Atualiza automaticamente quando clientes/análises são modificados
- **Cards de Overview**: Refletem mudanças imediatamente
- **Gráficos**: Recarregam dados atualizados
- **Filtros**: Aplicam-se aos dados mais recentes

### **Exemplo de Fluxo**

```javascript
// 1. Usuário adiciona novo cliente
const novoCliente = dataManager.addCliente(dadosCliente);

// 2. Dashboard é atualizado automaticamente
dataManager.updateDashboardData();

// 3. Interface é re-renderizada
dashboardManager.renderDashboard();
clientesManager.renderOverviewCards();
```

## 📱 **Integração com Módulos**

### **Dashboard Manager**
- Usa `getDashboardData()` para cards de resumo
- Usa `getNotificacoes()` para alertas recentes
- Usa `getEstatisticasPorSetor()` para gráficos

### **Clientes Manager**
- Usa `getClientes()` para lista de clientes
- Usa `addCliente()` para novos registros
- Usa `getEstatisticasPorSetor()` para overview

### **Análises Manager**
- Usa `getAnalises()` para tabela de análises
- Usa `addAnalise()` para novas análises
- Usa `getClientes()` para dropdown de clientes

## 🎨 **Vantagens da Centralização**

### **✅ Consistência**
- Todos os módulos usam os mesmos dados
- Formatação padronizada em todo o sistema
- Validações centralizadas

### **✅ Manutenibilidade**
- Um único local para atualizar dados
- Fácil adição de novos campos
- Lógica de negócio centralizada

### **✅ Performance**
- Dados carregados uma vez
- Cache inteligente
- Atualizações eficientes

### **✅ Escalabilidade**
- Fácil migração para API real
- Estrutura preparada para banco de dados
- Módulos independentes

## 🚀 **Próximos Passos**

### **Melhorias Futuras**
1. **Persistência**: Salvar dados no localStorage
2. **Sincronização**: API para dados em tempo real
3. **Cache**: Sistema de cache inteligente
4. **Validação**: Regras de negócio mais robustas
5. **Backup**: Sistema de backup/restore

### **Integração com Backend**
- Substituir dados mock por chamadas de API
- Manter mesma estrutura de dados
- Implementar sincronização bidirecional
- Adicionar autenticação real

---

**🎯 Sistema de Dados Centralizados - Funcionando Perfeitamente! 🎯**

Todos os módulos do sistema agora usam dados consistentes e atualizados em tempo real, garantindo uma experiência de usuário fluida e dados confiáveis.

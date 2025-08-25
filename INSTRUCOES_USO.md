# 📚 Instruções de Uso - FinSight Santander

## 🚀 Como Usar o Sistema

### 1. **Acesso Inicial**
- Acesse: `http://localhost:8080`
- O sistema automaticamente redirecionará para a tela de login
- Use qualquer usuário e senha para fazer login (sistema de desenvolvimento)

### 2. **Tela de Login**
- **Usuário**: Digite qualquer nome de usuário
- **Senha**: Digite qualquer senha
- Clique em "Entrar no Sistema"
- O sistema redirecionará para o Dashboard

### 3. **Navegação Principal**
Após o login, você terá acesso a:

#### 📊 **Dashboard**
- Visão geral do sistema
- Cards com métricas principais
- Gráficos de faturamento e perfis
- Alertas recentes
- Ações rápidas

#### 👥 **Clientes**
- Lista completa de clientes PJ
- Filtros por perfil, região e setor
- Busca por nome ou CNPJ
- Visualização em grid ou tabela
- Modal para adicionar novos clientes

#### 🔍 **Análises**
- Lista de análises de crédito
- Filtros por status, analista e data
- Modal para criar nova análise
- Visualização de resultados e scores

#### ⚙️ **Configurações**
- Perfil do usuário
- Preferências de notificações
- Configurações de exibição
- Alteração de senha
- Configurações avançadas

#### 🚪 **Sair**
- Botão para fazer logout
- Retorna para a tela de login

## 🎯 Funcionalidades Principais

### **Sistema de Autenticação**
- Login simples (qualquer usuário/senha em desenvolvimento)
- Controle de sessão
- Redirecionamento automático

### **Gestão de Clientes**
- **Visualização**: Grid responsivo ou tabela
- **Filtros**: Por perfil, região, setor
- **Busca**: Texto livre por nome/CNPJ
- **Ações**: Ver detalhes, editar, adicionar

### **Análises de Crédito**
- **Criação**: Modal completo com todos os campos
- **Filtros**: Por status, analista, data
- **Visualização**: Tabela com ações
- **Scores**: Códigos de cores por faixa

### **Dashboard Inteligente**
- **Métricas**: Total de clientes, score médio, inadimplência
- **Gráficos**: Faturamento mensal, distribuição por perfil
- **Alertas**: Notificações em tempo real
- **Ações Rápidas**: Links diretos para funcionalidades

## 🔧 Configurações Disponíveis

### **Perfil do Usuário**
- Nome completo
- Email
- Telefone
- Agência

### **Notificações**
- Alertas de inadimplência
- Reavaliações pendentes
- Documentação pendente
- Relatórios semanais

### **Interface**
- Tema (claro/escuro/automático)
- Idioma
- Itens por página
- Formato de data

### **Segurança**
- Alteração de senha
- Modo desenvolvedor
- Logs detalhados
- Backup automático

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- **Desktop**: Layout completo com sidebar
- **Tablet**: Adaptação automática
- **Mobile**: Menu colapsável

## 🎨 Personalização

### **Cores do Santander**
- Vermelho principal: `#dc2626`
- Vermelho escuro: `#991b1b`
- Gradientes e transparências

### **Componentes**
- Cards com sombras e bordas
- Botões com hover effects
- Modais responsivos
- Tabelas com hover

## 🔍 Banco de Dados

### **Acesso ao Console H2**
- URL: `http://localhost:8080/h2-console`
- Driver: `org.h2.Driver`
- URL: `jdbc:h2:mem:testdb`
- Usuário: `sa`
- Senha: `password`

### **Dados Disponíveis**
- 15 Clientes PJ com dados completos
- 10 Gerentes de relacionamento
- Scores e classificações
- Histórico de faturamento
- Produtos bancários

## 🚨 Solução de Problemas

### **Erro de Login**
- Verifique se o Spring Boot está rodando
- Limpe o cache do navegador
- Verifique o console do navegador

### **Página não Carrega**
- Verifique a porta 8080
- Confirme se o Maven está funcionando
- Verifique os logs do Spring Boot

### **Dados não Aparecem**
- Acesse o console H2 para verificar os dados
- Verifique se os arquivos `schema.sql` e `data.sql` estão na pasta `resources`

## 📋 Próximos Passos

### **Para Desenvolvimento**
1. Implementar autenticação real
2. Conectar com banco de dados externo
3. Adicionar APIs REST
4. Implementar validações de backend

### **Para Produção**
1. Configurar HTTPS
2. Implementar autenticação robusta
3. Configurar monitoramento
4. Implementar backup automático

## 🎉 Recursos Especiais

### **Modo Desenvolvedor**
- Ative nas configurações avançadas
- Logs detalhados
- Recursos de debug

### **Exportação/Importação**
- Exporte suas configurações
- Importe configurações de outros usuários
- Backup automático

### **Temas**
- Claro (padrão)
- Escuro
- Automático (baseado no sistema)

---

**🎯 Sistema pronto para uso! Explore todas as funcionalidades e personalize conforme suas necessidades.**

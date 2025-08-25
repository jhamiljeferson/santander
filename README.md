# FinSight - Sistema de Análise de Crédito PJ

## 📋 Descrição do Projeto

O **FinSight** é um sistema completo de análise de crédito para Pessoa Jurídica desenvolvido para o Santander. O sistema permite aos gerentes de relacionamento analisar o perfil de risco dos clientes PJ, acompanhar indicadores financeiros e tomar decisões de crédito baseadas em dados históricos e análises estruturadas.

## 🏗️ Arquitetura do Sistema

### Frontend
- **HTML5** com design responsivo
- **Tailwind CSS** para estilização moderna
- **Chart.js** para visualizações gráficas
- **JavaScript** para interatividade

### Backend
- **Spring Boot 3.5.0** com Java 17
- **Spring Data JPA** para persistência
- **H2 Database** para desenvolvimento e testes
- **Maven** para gerenciamento de dependências

## 🗄️ Banco de Dados

### Estrutura das Tabelas

#### 1. **clientes** - Cadastro de Clientes PJ
- Informações básicas: razão social, CNPJ, data de abertura
- Dados empresariais: ramo de atividade, porte, faturamento
- Metadados: timestamps de criação e atualização

#### 2. **enderecos** - Endereços dos Clientes
- Localização completa com região geográfica
- Relacionamento 1:1 com clientes

#### 3. **contatos** - Contatos dos Clientes
- Pessoas de contato com cargos e informações
- Múltiplos contatos por cliente

#### 4. **gerentes** - Gerentes de Relacionamento
- Cadastro dos gerentes do banco
- Especialidades e informações de contato

#### 5. **relacionamentos** - Relacionamento Cliente-Gerente
- Histórico de relacionamentos
- Controle de status e datas

#### 6. **scores** - Scores e Classificações
- Score Santander e classificação de risco
- Perfil da empresa (Início, Expansão, Madura, Declínio)
- Datas de avaliação e reavaliação

#### 7. **produtos_bancarios** - Catálogo de Produtos
- Produtos oferecidos pelo banco
- Categorização por tipo

#### 8. **contratos_produtos** - Contratos de Produtos
- Produtos contratados pelos clientes
- Valores, taxas e status dos contratos

#### 9. **faturamento_mensal** - Faturamento Mensal
- Histórico de faturamento por cliente
- Receitas, custos e margem de lucro

#### 10. **indicadores_financeiros** - Indicadores Financeiros
- Saldo médio em conta
- Volume de operações de crédito
- Limites disponíveis e inadimplência

#### 11. **analises_credito** - Análises de Crédito
- Histórico de análises realizadas
- Resultados e recomendações
- Observações dos analistas

#### 12. **documentos** - Gestão de Documentos
- Controle de documentação dos clientes
- Status de atualização e pendências

#### 13. **historico_transacoes** - Histórico de Transações
- Movimentações financeiras dos clientes
- Tipos de transação e valores

#### 14. **alertas** - Sistema de Alertas
- Notificações e alertas para os clientes
- Controle de prioridade e status

### Dados Mock Incluídos

O banco é populado com dados realistas incluindo:

- **15 Clientes PJ** de diferentes setores e portes
- **10 Gerentes** com especialidades variadas
- **Dados de faturamento** dos últimos 12 meses
- **Scores e classificações** de risco
- **Produtos bancários** contratados
- **Indicadores financeiros** atualizados
- **Histórico de transações** e análises

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Java 17 ou superior
- Maven 3.6+
- Navegador web moderno

### Passos para Execução

1. **Clone o repositório**
   ```bash
   git clone [URL_DO_REPOSITORIO]
   cd Analise_Perfil_PJ_Challenge-main
   ```

2. **Execute o projeto Spring Boot**
   ```bash
   mvn spring-boot:run
   ```

3. **Acesse a aplicação**
   - Frontend: http://localhost:8080
   - Console H2: http://localhost:8080/h2-console

### Configurações do Banco H2

- **URL**: `jdbc:h2:mem:testdb`
- **Usuário**: `sa`
- **Senha**: `password`
- **Driver**: `org.h2.Driver`

## 📊 Funcionalidades do Frontend

### 1. Sistema de Autenticação (`login.html`)
- **Login seguro** com validação de campos
- **Opção "lembrar usuário"** para conveniência
- **Redirecionamento automático** para dashboard
- **Interface moderna** com branding Santander

### 2. Dashboard Principal (`dashboard.html`)
- **Visão geral** do sistema com métricas principais
- **Gráficos interativos** com Chart.js
- **Ações rápidas** para funcionalidades principais
- **Alertas recentes** e notificações
- **Cards de resumo** com informações importantes

### 3. Gestão de Clientes (`clientes.html`)
- **Grid/Lista** de todos os clientes
- **Filtros avançados** por perfil, geografia, setor e score
- **Busca inteligente** por nome ou CNPJ
- **Alternância** entre visualizações
- **Modal de novo cliente** com validação
- **Ações de edição** e visualização

### 4. Sistema de Análises (`analises.html`)
- **Listagem de análises** com filtros por status e analista
- **Criação de novas análises** via modal
- **Sistema de scores** e resultados
- **Histórico completo** de análises
- **Validação de formulários** em tempo real

### 5. Configurações (`configuracoes.html`)
- **Perfil do usuário** editável
- **Preferências de notificações** configuráveis
- **Configurações de exibição** (tema, idioma)
- **Segurança** e alteração de senha
- **Importação/exportação** de configurações

### 6. Recursos Visuais e UX
- **Design responsivo** com Tailwind CSS
- **Navegação intuitiva** com sidebar dinâmica
- **Tema escuro/claro** configurável
- **Sistema de notificações** toast
- **Validação avançada** de formulários
- **Cores corporativas** do Santander

## 🔍 Consultas SQL Úteis

### Clientes por Score
```sql
SELECT c.razao_social, s.score_santander, s.perfil_empresa
FROM clientes c
JOIN scores s ON c.id = s.cliente_id
WHERE s.score_santander >= 700
ORDER BY s.score_santander DESC;
```

### Faturamento por Região
```sql
SELECT e.regiao, SUM(f.faturamento) as total_faturamento
FROM faturamento_mensal f
JOIN clientes c ON f.cliente_id = c.id
JOIN enderecos e ON c.id = e.cliente_id
WHERE f.ano = 2024
GROUP BY e.regiao
ORDER BY total_faturamento DESC;
```

### Clientes com Inadimplência
```sql
SELECT c.razao_social, i.dias_inadimplencia, i.risco_credito
FROM clientes c
JOIN indicadores_financeiros i ON c.id = i.cliente_id
WHERE i.inadimplencia = true
ORDER BY i.dias_inadimplencia DESC;
```

### Produtos Mais Contratados
```sql
SELECT pb.nome, COUNT(*) as total_contratos
FROM contratos_produtos cp
JOIN produtos_bancarios pb ON cp.produto_id = pb.id
WHERE cp.status = 'ATIVO'
GROUP BY pb.nome
ORDER BY total_contratos DESC;
```

## 📈 Análises Disponíveis

### Perfis de Empresa
- **Início**: Empresas novas com potencial de crescimento
- **Expansão**: Empresas em crescimento acelerado
- **Madura**: Empresas consolidadas e estáveis
- **Declínio**: Empresas com dificuldades ou setor em crise

### Classificação de Risco
- **Baixo**: Score 700+ (cliente de baixo risco)
- **Médio**: Score 600-699 (risco moderado)
- **Alto**: Score <600 (alto risco, necessita atenção)

### Indicadores Setoriais
- **Tecnologia**: Setor em alta com bons indicadores
- **Construção**: Setor em dificuldades
- **Varejo**: Performance variável por região
- **Agronegócio**: Setor promissor com crescimento

## 🛠️ Desenvolvimento

### Estrutura de Arquivos
```
src/
├── main/
│   ├── java/          # Código Java (Spring Boot)
│   └── resources/
│       ├── static/    # Frontend (HTML, CSS, JS)
│       ├── schema.sql # Estrutura do banco
│       └── data.sql   # Dados mock
└── test/              # Testes unitários
```

### Tecnologias Utilizadas
- **Backend**: Spring Boot, JPA, H2
- **Frontend**: HTML5, Tailwind CSS, Chart.js
- **Build**: Maven
- **Banco**: H2 (memória)

## 📝 Próximos Passos

### Melhorias Sugeridas
1. **API REST** para integração com outros sistemas
2. **Autenticação** e controle de acesso
3. **Relatórios** em PDF/Excel
4. **Notificações** em tempo real
5. **Dashboard** executivo com KPIs
6. **Integração** com sistemas externos

### Funcionalidades Futuras
- **Machine Learning** para análise de risco
- **Alertas automáticos** baseados em regras
- **Workflow** de aprovação de crédito
- **Módulo de compliance** e regulamentação
- **Integração** com Serasa e outros bureaus

## 🤝 Contribuição

Para contribuir com o projeto:

1. Fork o repositório
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto foi desenvolvido para o Challenge da FIAP com o Santander.

---

**Desenvolvido por**: [Seu Nome]  
**Instituição**: FIAP  
**Parceiro**: Santander  
**Data**: 2024

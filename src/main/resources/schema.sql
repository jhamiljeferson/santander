-- Schema do Banco de Dados FinSight - Análise de Crédito PJ

-- Tabela de Clientes PJ
CREATE TABLE IF NOT EXISTS clientes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    razao_social VARCHAR(255) NOT NULL,
    nome_fantasia VARCHAR(255),
    cnpj VARCHAR(18) UNIQUE NOT NULL,
    data_abertura DATE,
    ramo_atividade VARCHAR(100),
    porte_empresa VARCHAR(50),
    faturamento_anual DECIMAL(15,2),
    funcionarios INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabela de Endereços
CREATE TABLE IF NOT EXISTS enderecos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    logradouro VARCHAR(255),
    numero VARCHAR(20),
    complemento VARCHAR(100),
    bairro VARCHAR(100),
    cidade VARCHAR(100),
    estado VARCHAR(2),
    cep VARCHAR(9),
    regiao VARCHAR(50),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Contatos
CREATE TABLE IF NOT EXISTS contatos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    nome VARCHAR(255),
    cargo VARCHAR(100),
    email VARCHAR(255),
    telefone VARCHAR(20),
    celular VARCHAR(20),
    tipo_contato VARCHAR(50),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Gerentes
CREATE TABLE IF NOT EXISTS gerentes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    matricula VARCHAR(20) UNIQUE,
    email VARCHAR(255),
    telefone VARCHAR(20),
    agencia VARCHAR(20),
    especialidade VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Relacionamentos Cliente-Gerente
CREATE TABLE IF NOT EXISTS relacionamentos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    gerente_id BIGINT NOT NULL,
    data_inicio DATE,
    data_fim DATE,
    status VARCHAR(50) DEFAULT 'ATIVO',
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (gerente_id) REFERENCES gerentes(id)
);

-- Tabela de Scores e Classificações
CREATE TABLE IF NOT EXISTS scores (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    score_santander INTEGER,
    classificacao_risco VARCHAR(50),
    perfil_empresa VARCHAR(50),
    data_avaliacao DATE,
    proxima_reavaliacao DATE,
    observacoes TEXT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Produtos Bancários
CREATE TABLE IF NOT EXISTS produtos_bancarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(50),
    descricao TEXT,
    ativo BOOLEAN DEFAULT TRUE
);

-- Tabela de Contratos de Produtos
CREATE TABLE IF NOT EXISTS contratos_produtos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    produto_id BIGINT NOT NULL,
    data_contratacao DATE,
    data_vencimento DATE,
    valor_contratado DECIMAL(15,2),
    valor_utilizado DECIMAL(15,2),
    taxa_juros DECIMAL(5,4),
    status VARCHAR(50),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (produto_id) REFERENCES produtos_bancarios(id)
);

-- Tabela de Faturamento Mensal
CREATE TABLE IF NOT EXISTS faturamento_mensal (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    ano INTEGER NOT NULL,
    mes INTEGER NOT NULL,
    faturamento DECIMAL(15,2),
    receita DECIMAL(15,2),
    custos DECIMAL(15,2),
    margem_lucro DECIMAL(5,2),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    UNIQUE KEY uk_faturamento (cliente_id, ano, mes)
);

-- Tabela de Indicadores Financeiros
CREATE TABLE IF NOT EXISTS indicadores_financeiros (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    data_referencia DATE,
    saldo_medio_conta DECIMAL(15,2),
    volume_operacoes_credito DECIMAL(15,2),
    limite_credito_disponivel DECIMAL(15,2),
    inadimplencia BOOLEAN DEFAULT FALSE,
    dias_inadimplencia INTEGER DEFAULT 0,
    risco_credito VARCHAR(50),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Análises de Crédito
CREATE TABLE IF NOT EXISTS analises_credito (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    data_analise DATE,
    analista VARCHAR(255),
    resultado VARCHAR(50),
    score_calculado INTEGER,
    recomendacao TEXT,
    observacoes TEXT,
    status VARCHAR(50),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Documentos
CREATE TABLE IF NOT EXISTS documentos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    tipo_documento VARCHAR(100),
    nome_arquivo VARCHAR(255),
    data_upload DATE,
    status VARCHAR(50),
    observacoes TEXT,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Histórico de Transações
CREATE TABLE IF NOT EXISTS historico_transacoes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    data_transacao TIMESTAMP,
    tipo_transacao VARCHAR(100),
    valor DECIMAL(15,2),
    descricao TEXT,
    status VARCHAR(50),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Tabela de Alertas e Notificações
CREATE TABLE IF NOT EXISTS alertas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_id BIGINT NOT NULL,
    tipo_alerta VARCHAR(100),
    descricao TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_resolucao TIMESTAMP,
    status VARCHAR(50) DEFAULT 'ATIVO',
    prioridade VARCHAR(20),
    FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

-- Índices para melhor performance
CREATE INDEX idx_clientes_cnpj ON clientes(cnpj);
CREATE INDEX idx_clientes_razao_social ON clientes(razao_social);
CREATE INDEX idx_scores_cliente ON scores(cliente_id);
CREATE INDEX idx_faturamento_cliente_ano_mes ON faturamento_mensal(cliente_id, ano, mes);
CREATE INDEX idx_relacionamentos_cliente ON relacionamentos(cliente_id);
CREATE INDEX idx_contratos_cliente ON contratos_produtos(cliente_id);

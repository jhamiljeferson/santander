-- Dados Mock para o Banco FinSight - Análise de Crédito PJ

-- Inserção de Gerentes
INSERT INTO gerentes (nome, matricula, email, telefone, agencia, especialidade) VALUES
('Ana Silva', 'G001', 'ana.silva@santander.com.br', '(11) 99999-0001', 'AG001', 'Pequenas Empresas'),
('João Dias', 'G002', 'joao.dias@santander.com.br', '(11) 99999-0002', 'AG002', 'Médias Empresas'),
('Maria Luz', 'G003', 'maria.luz@santander.com.br', '(11) 99999-0003', 'AG003', 'Grandes Empresas'),
('Carlos Mendes', 'G004', 'carlos.mendes@santander.com.br', '(11) 99999-0004', 'AG004', 'Startups'),
('Paula Lima', 'G005', 'paula.lima@santander.com.br', '(11) 99999-0005', 'AG005', 'Tecnologia'),
('Rafael Souza', 'G006', 'rafael.souza@santander.com.br', '(11) 99999-0006', 'AG006', 'Construção'),
('Luciana Gomes', 'G007', 'luciana.gomes@santander.com.br', '(11) 99999-0007', 'AG007', 'Agronegócio'),
('Julio César', 'G008', 'julio.cesar@santander.com.br', '(11) 99999-0008', 'AG008', 'Varejo'),
('Tiago Ramos', 'G009', 'tiago.ramos@santander.com.br', '(11) 99999-0009', 'AG009', 'Serviços'),
('Renata Dias', 'G010', 'renata.dias@santander.com.br', '(11) 99999-0010', 'AG010', 'Saúde');

-- Inserção de Clientes PJ
INSERT INTO clientes (razao_social, nome_fantasia, cnpj, data_abertura, ramo_atividade, porte_empresa, faturamento_anual, funcionarios) VALUES
('Tech Solutions LTDA', 'Tech Soluções', '12.345.678/0001-90', '2018-03-15', 'Tecnologia', 'Média', 1800000.00, 45),
('Alpha Indústria S/A', 'Alpha Indústria', '33.987.654/0001-12', '2010-08-22', 'Indústria', 'Grande', 8500000.00, 120),
('Beta Comércio ME', 'Beta Comércio', '55.321.654/0001-22', '2022-01-10', 'Varejo', 'Pequena', 450000.00, 8),
('Delta Tech S/A', 'Delta Tech', '79.634.123/0001-67', '2015-11-05', 'Tecnologia', 'Média', 3200000.00, 65),
('Logística Forte LTDA', 'Logística Forte', '20.123.456/0001-90', '2012-06-18', 'Logística', 'Média', 2800000.00, 35),
('Construtora Alpha LTDA', 'Construtora Alpha', '14.654.321/0001-76', '2008-12-03', 'Construção', 'Grande', 12000000.00, 200),
('AgroVale LTDA', 'AgroVale', '87.654.321/0001-87', '2021-04-20', 'Agronegócio', 'Média', 1500000.00, 25),
('MoveArt Design LTDA', 'MoveArt Design', '65.432.198/0001-54', '2019-07-12', 'Design', 'Pequena', 680000.00, 12),
('Net Solutions S/A', 'Net Solutions', '98.123.456/0001-77', '2016-09-30', 'Tecnologia', 'Média', 4100000.00, 78),
('Farmácia Vida LTDA', 'Farmácia Vida', '45.876.123/0001-00', '2020-02-14', 'Saúde', 'Pequena', 320000.00, 6),
('Print Rápido LTDA', 'Print Rápido', '21.654.987/0001-22', '2017-05-25', 'Impressão', 'Pequena', 180000.00, 4),
('Max Eletros LTDA', 'Max Eletros', '77.321.987/0001-43', '2013-10-08', 'Eletrônicos', 'Média', 2200000.00, 28),
('Auto Peças Sul LTDA', 'Auto Peças Sul', '11.999.888/0001-66', '2011-03-17', 'Automotivo', 'Média', 3500000.00, 42),
('Pet Mais LTDA', 'Pet Mais', '34.555.666/0001-77', '2023-06-01', 'Pet Shop', 'Pequena', 280000.00, 5),
('Doces Regina LTDA', 'Doces Regina', '22.111.333/0001-55', '2014-12-10', 'Alimentação', 'Pequena', 420000.00, 7);

-- Inserção de Endereços
INSERT INTO enderecos (cliente_id, logradouro, numero, complemento, bairro, cidade, estado, cep, regiao) VALUES
(1, 'Rua das Tecnologias', '150', 'Sala 301', 'Vila Madalena', 'São Paulo', 'SP', '05433-000', 'Sudeste'),
(2, 'Av. Industrial', '2500', 'Galpão A', 'Centro Industrial', 'Campinas', 'SP', '13000-000', 'Sudeste'),
(3, 'Rua do Comércio', '45', 'Loja 12', 'Centro', 'Curitiba', 'PR', '80000-000', 'Sul'),
(4, 'Av. Paulista', '1000', 'Andar 15', 'Bela Vista', 'São Paulo', 'SP', '01310-100', 'Sudeste'),
(5, 'Rua da Logística', '800', 'Galpão 5', 'Vila Industrial', 'São Paulo', 'SP', '03000-000', 'Sudeste'),
(6, 'Av. das Construções', '1500', 'Sede', 'Jardim Europa', 'São Paulo', 'SP', '01450-000', 'Sudeste'),
(7, 'Fazenda AgroVale', 'S/N', 'Sede', 'Zona Rural', 'Goiânia', 'GO', '74000-000', 'Centro-Oeste'),
(8, 'Rua do Design', '78', 'Studio 3', 'Vila Olímpia', 'São Paulo', 'SP', '04552-000', 'Sudeste'),
(9, 'Av. da Tecnologia', '2000', 'Torre A', 'Brooklin', 'São Paulo', 'SP', '04567-000', 'Sudeste'),
(10, 'Rua da Saúde', '120', 'Loja 5', 'Vila Mariana', 'São Paulo', 'SP', '04000-000', 'Sudeste'),
(11, 'Rua da Impressão', '89', 'Loja 2', 'Centro', 'Porto Alegre', 'RS', '90000-000', 'Sul'),
(12, 'Av. dos Eletrônicos', '450', 'Loja 15', 'Centro', 'Belo Horizonte', 'MG', '30000-000', 'Sudeste'),
(13, 'Rua das Auto Peças', '320', 'Galpão 8', 'Vila Industrial', 'Porto Alegre', 'RS', '90000-000', 'Sul'),
(14, 'Rua dos Pets', '67', 'Loja 8', 'Vila Nova', 'Salvador', 'BA', '40000-000', 'Nordeste'),
(15, 'Rua dos Doces', '156', 'Loja 12', 'Centro', 'Recife', 'PE', '50000-000', 'Nordeste');

-- Inserção de Contatos
INSERT INTO contatos (cliente_id, nome, cargo, email, telefone, celular, tipo_contato) VALUES
(1, 'Roberto Santos', 'Diretor Financeiro', 'roberto@techsolutions.com.br', '(11) 3333-0001', '(11) 99999-1111', 'Principal'),
(1, 'Carla Mendes', 'Gerente Comercial', 'carla@techsolutions.com.br', '(11) 3333-0002', '(11) 99999-1112', 'Comercial'),
(2, 'Fernando Costa', 'CEO', 'fernando@alphaindustria.com.br', '(19) 3333-0001', '(19) 99999-2222', 'Principal'),
(3, 'Patrícia Lima', 'Proprietária', 'patricia@betacomercio.com.br', '(41) 3333-0001', '(41) 99999-3333', 'Principal'),
(4, 'Ricardo Alves', 'Diretor Executivo', 'ricardo@deltatech.com.br', '(11) 3333-0003', '(11) 99999-4444', 'Principal'),
(5, 'Marcos Silva', 'Gerente Operacional', 'marcos@logisticaforte.com.br', '(11) 3333-0004', '(11) 99999-5555', 'Operacional'),
(6, 'Antônio Pereira', 'Diretor Administrativo', 'antonio@construtoraalpha.com.br', '(11) 3333-0005', '(11) 99999-6666', 'Administrativo'),
(7, 'José Oliveira', 'Proprietário', 'jose@agrovale.com.br', '(62) 3333-0001', '(62) 99999-7777', 'Principal'),
(8, 'Mariana Costa', 'Diretora Criativa', 'mariana@moveart.com.br', '(11) 3333-0006', '(11) 99999-8888', 'Criativo'),
(9, 'Lucas Ferreira', 'CTO', 'lucas@netsolutions.com.br', '(11) 3333-0007', '(11) 99999-9999', 'Tecnologia'),
(10, 'Beatriz Santos', 'Proprietária', 'beatriz@farmaciavida.com.br', '(11) 3333-0008', '(11) 99999-0000', 'Principal'),
(11, 'Carlos Eduardo', 'Proprietário', 'carlos@printrapido.com.br', '(51) 3333-0001', '(51) 99999-1111', 'Principal'),
(12, 'Ana Paula', 'Gerente', 'ana@maxeletros.com.br', '(31) 3333-0001', '(31) 99999-2222', 'Comercial'),
(13, 'Roberto Carlos', 'Proprietário', 'roberto@autopecassul.com.br', '(51) 3333-0002', '(51) 99999-3333', 'Principal'),
(14, 'Fernanda Lima', 'Proprietária', 'fernanda@petmais.com.br', '(71) 3333-0001', '(71) 99999-4444', 'Principal'),
(15, 'Regina Lopes', 'Proprietária', 'regina@docesregina.com.br', '(81) 3333-0001', '(81) 99999-5555', 'Principal');

-- Inserção de Relacionamentos Cliente-Gerente
INSERT INTO relacionamentos (cliente_id, gerente_id, data_inicio, data_fim, status) VALUES
(1, 1, '2020-01-15', NULL, 'ATIVO'),
(2, 2, '2015-03-10', NULL, 'ATIVO'),
(3, 3, '2022-02-01', NULL, 'ATIVO'),
(4, 4, '2018-06-20', NULL, 'ATIVO'),
(5, 5, '2013-09-15', NULL, 'ATIVO'),
(6, 6, '2010-01-05', NULL, 'ATIVO'),
(7, 7, '2021-05-10', NULL, 'ATIVO'),
(8, 8, '2020-08-12', NULL, 'ATIVO'),
(9, 9, '2017-03-25', NULL, 'ATIVO'),
(10, 10, '2020-03-01', NULL, 'ATIVO'),
(11, 3, '2022-06-15', NULL, 'ATIVO'),
(12, 2, '2014-11-08', NULL, 'ATIVO'),
(13, 3, '2012-04-20', NULL, 'ATIVO'),
(14, 7, '2023-07-01', NULL, 'ATIVO'),
(15, 7, '2015-01-15', NULL, 'ATIVO');

-- Inserção de Scores e Classificações
INSERT INTO scores (cliente_id, score_santander, classificacao_risco, perfil_empresa, data_avaliacao, proxima_reavaliacao, observacoes) VALUES
(1, 780, 'BAIXO', 'EXPANSAO', '2024-01-15', '2024-07-15', 'Cliente com excelente histórico e crescimento consistente'),
(2, 650, 'MEDIO', 'DECLINIO', '2024-01-10', '2024-04-10', 'Setor em dificuldades, mas cliente com boa estrutura'),
(3, 720, 'BAIXO', 'INICIO', '2024-01-20', '2024-07-20', 'Novo cliente com potencial, necessita acompanhamento'),
(4, 810, 'BAIXO', 'MADURA', '2024-01-12', '2024-07-12', 'Cliente consolidado com excelente performance'),
(5, 750, 'BAIXO', 'EXPANSAO', '2024-01-18', '2024-07-18', 'Crescimento sustentável e boa gestão'),
(6, 580, 'ALTO', 'DECLINIO', '2024-01-05', '2024-03-05', 'Setor em crise, necessita reestruturação'),
(7, 690, 'MEDIO', 'INICIO', '2024-01-22', '2024-04-22', 'Setor promissor, cliente em desenvolvimento'),
(8, 730, 'BAIXO', 'MADURA', '2024-01-14', '2024-07-14', 'Cliente estável com nicho bem definido'),
(9, 790, 'BAIXO', 'EXPANSAO', '2024-01-16', '2024-07-16', 'Tecnologia em alta, cliente inovador'),
(10, 680, 'MEDIO', 'INICIO', '2024-01-25', '2024-04-25', 'Setor regulamentado, cliente em crescimento'),
(11, 620, 'MEDIO', 'DECLINIO', '2024-01-08', '2024-03-08', 'Setor tradicional em transformação'),
(12, 710, 'BAIXO', 'MADURA', '2024-01-19', '2024-07-19', 'Cliente consolidado no varejo'),
(13, 760, 'BAIXO', 'EXPANSAO', '2024-01-11', '2024-07-11', 'Setor automotivo em crescimento'),
(14, 650, 'MEDIO', 'INICIO', '2024-01-28', '2024-04-28', 'Novo segmento, potencial de crescimento'),
(15, 700, 'BAIXO', 'MADURA', '2024-01-30', '2024-07-30', 'Cliente tradicional com boa gestão');

-- Inserção de Produtos Bancários
INSERT INTO produtos_bancarios (nome, tipo, descricao, ativo) VALUES
('Conta PJ', 'Conta Corrente', 'Conta corrente empresarial com tarifas diferenciadas', true),
('Capital de Giro', 'Crédito', 'Linha de crédito para capital de giro', true),
('Máquina de Cartão', 'Pagamento', 'Terminal de pagamento com cartão', true),
('Seguro Empresarial', 'Seguro', 'Cobertura para riscos empresariais', true),
('Investimento PJ', 'Investimento', 'Aplicações financeiras para empresas', true),
('Financiamento Imobiliário', 'Crédito', 'Financiamento para aquisição de imóveis', true),
('Leasing', 'Crédito', 'Arrendamento mercantil', true),
('Cobrança Bancária', 'Cobrança', 'Serviços de cobrança e recebimento', true),
('Câmbio', 'Câmbio', 'Operações de câmbio para empresas', true),
('Previdência Empresarial', 'Previdência', 'Planos de previdência para funcionários', true);

-- Inserção de Contratos de Produtos
INSERT INTO contratos_produtos (cliente_id, produto_id, data_contratacao, data_vencimento, valor_contratado, valor_utilizado, taxa_juros, status) VALUES
(1, 1, '2020-01-15', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(1, 2, '2020-03-20', '2025-03-20', 120000.00, 85000.00, 0.0150, 'ATIVO'),
(1, 3, '2020-02-10', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(1, 4, '2020-04-05', '2025-04-05', 5000.00, 5000.00, 0.00, 'ATIVO'),
(2, 1, '2015-03-10', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(2, 2, '2016-01-15', '2024-12-31', 500000.00, 480000.00, 0.0180, 'ATIVO'),
(2, 5, '2017-06-20', NULL, 100000.00, 100000.00, 0.0080, 'ATIVO'),
(3, 1, '2022-02-01', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(3, 3, '2022-03-15', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(4, 1, '2018-06-20', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(4, 2, '2019-01-10', '2026-01-10', 300000.00, 180000.00, 0.0160, 'ATIVO'),
(4, 6, '2020-03-15', '2030-03-15', 800000.00, 800000.00, 0.0120, 'ATIVO'),
(5, 1, '2013-09-15', NULL, 0.00, 0.00, 0.00, 'ATIVO'),
(5, 2, '2014-02-20', '2024-12-31', 200000.00, 150000.00, 0.0170, 'ATIVO'),
(5, 7, '2015-08-10', '2025-08-10', 150000.00, 150000.00, 0.0140, 'ATIVO');

-- Inserção de Faturamento Mensal (últimos 12 meses para alguns clientes)
INSERT INTO faturamento_mensal (cliente_id, ano, mes, faturamento, receita, custos, margem_lucro) VALUES
-- Tech Solutions LTDA (2024)
(1, 2024, 1, 85000.00, 85000.00, 68000.00, 20.00),
(1, 2024, 2, 88000.00, 88000.00, 70400.00, 20.00),
(1, 2024, 3, 90000.00, 90000.00, 72000.00, 20.00),
(1, 2024, 4, 93000.00, 93000.00, 74400.00, 20.00),
(1, 2024, 5, 96000.00, 96000.00, 76800.00, 20.00),
(1, 2024, 6, 100000.00, 100000.00, 80000.00, 20.00),
(1, 2024, 7, 104000.00, 104000.00, 83200.00, 20.00),
(1, 2024, 8, 110000.00, 110000.00, 88000.00, 20.00),
(1, 2024, 9, 120000.00, 120000.00, 96000.00, 20.00),
(1, 2024, 10, 130000.00, 130000.00, 104000.00, 20.00),
(1, 2024, 11, 145000.00, 145000.00, 116000.00, 20.00),
(1, 2024, 12, 150000.00, 150000.00, 120000.00, 20.00),

-- Alpha Indústria (2024)
(2, 2024, 1, 650000.00, 650000.00, 520000.00, 20.00),
(2, 2024, 2, 680000.00, 680000.00, 544000.00, 20.00),
(2, 2024, 3, 700000.00, 700000.00, 560000.00, 20.00),
(2, 2024, 4, 720000.00, 720000.00, 576000.00, 20.00),
(2, 2024, 5, 750000.00, 750000.00, 600000.00, 20.00),
(2, 2024, 6, 780000.00, 780000.00, 624000.00, 20.00),
(2, 2024, 7, 800000.00, 800000.00, 640000.00, 20.00),
(2, 2024, 8, 820000.00, 820000.00, 656000.00, 20.00),
(2, 2024, 9, 850000.00, 850000.00, 680000.00, 20.00),
(2, 2024, 10, 880000.00, 880000.00, 704000.00, 20.00),
(2, 2024, 11, 900000.00, 900000.00, 720000.00, 20.00),
(2, 2024, 12, 920000.00, 920000.00, 736000.00, 20.00),

-- Beta Comércio (2024)
(3, 2024, 1, 35000.00, 35000.00, 28000.00, 20.00),
(3, 2024, 2, 38000.00, 38000.00, 30400.00, 20.00),
(3, 2024, 3, 40000.00, 40000.00, 32000.00, 20.00),
(3, 2024, 4, 42000.00, 42000.00, 33600.00, 20.00),
(3, 2024, 5, 45000.00, 45000.00, 36000.00, 20.00),
(3, 2024, 6, 48000.00, 48000.00, 38400.00, 20.00),
(3, 2024, 7, 50000.00, 50000.00, 40000.00, 20.00),
(3, 2024, 8, 52000.00, 52000.00, 41600.00, 20.00),
(3, 2024, 9, 55000.00, 55000.00, 44000.00, 20.00),
(3, 2024, 10, 58000.00, 58000.00, 46400.00, 20.00),
(3, 2024, 11, 60000.00, 60000.00, 48000.00, 20.00),
(3, 2024, 12, 65000.00, 65000.00, 52000.00, 20.00);

-- Inserção de Indicadores Financeiros
INSERT INTO indicadores_financeiros (cliente_id, data_referencia, saldo_medio_conta, volume_operacoes_credito, limite_credito_disponivel, inadimplencia, dias_inadimplencia, risco_credito) VALUES
(1, '2024-01-31', 45000.00, 120000.00, 80000.00, false, 0, 'BAIXO'),
(2, '2024-01-31', 180000.00, 500000.00, 200000.00, false, 0, 'MEDIO'),
(3, '2024-01-31', 25000.00, 80000.00, 50000.00, false, 0, 'BAIXO'),
(4, '2024-01-31', 120000.00, 300000.00, 150000.00, false, 0, 'BAIXO'),
(5, '2024-01-31', 95000.00, 200000.00, 100000.00, false, 0, 'BAIXO'),
(6, '2024-01-31', 250000.00, 800000.00, 300000.00, true, 15, 'ALTO'),
(7, '2024-01-31', 35000.00, 100000.00, 60000.00, false, 0, 'MEDIO'),
(8, '2024-01-31', 28000.00, 60000.00, 40000.00, false, 0, 'BAIXO'),
(9, '2024-01-31', 150000.00, 400000.00, 200000.00, false, 0, 'BAIXO'),
(10, '2024-01-31', 15000.00, 40000.00, 25000.00, false, 0, 'MEDIO'),
(11, '2024-01-31', 8000.00, 25000.00, 15000.00, false, 0, 'MEDIO'),
(12, '2024-01-31', 75000.00, 180000.00, 100000.00, false, 0, 'BAIXO'),
(13, '2024-01-31', 120000.00, 350000.00, 150000.00, false, 0, 'BAIXO'),
(14, '2024-01-31', 12000.00, 30000.00, 20000.00, false, 0, 'MEDIO'),
(15, '2024-01-31', 18000.00, 45000.00, 30000.00, false, 0, 'BAIXO');

-- Inserção de Análises de Crédito
INSERT INTO analises_credito (cliente_id, data_analise, analista, resultado, score_calculado, recomendacao, observacoes, status) VALUES
(1, '2024-01-15', 'Ana Silva', 'APROVADO', 780, 'Aprovar aumento de limite para R$ 150.000,00', 'Cliente com excelente histórico e crescimento consistente', 'APROVADO'),
(2, '2024-01-10', 'João Dias', 'APROVADO_COM_RESTRICOES', 650, 'Manter limite atual e reavaliar em 3 meses', 'Setor em dificuldades, mas cliente com boa estrutura', 'APROVADO'),
(3, '2024-01-20', 'Maria Luz', 'APROVADO', 720, 'Aprovar primeira operação de crédito', 'Novo cliente com potencial, necessita acompanhamento', 'APROVADO'),
(4, '2024-01-12', 'Carlos Mendes', 'APROVADO', 810, 'Aprovar todas as operações solicitadas', 'Cliente consolidado com excelente performance', 'APROVADO'),
(5, '2024-01-18', 'Paula Lima', 'APROVADO', 750, 'Aprovar renovação de limites', 'Crescimento sustentável e boa gestão', 'APROVADO'),
(6, '2024-01-05', 'Rafael Souza', 'REPROVADO', 580, 'Suspender novas operações até reestruturação', 'Setor em crise, necessita reestruturação', 'REPROVADO'),
(7, '2024-01-22', 'Luciana Gomes', 'APROVADO_COM_RESTRICOES', 690, 'Aprovar com monitoramento mensal', 'Setor promissor, cliente em desenvolvimento', 'APROVADO'),
(8, '2024-01-14', 'Julio César', 'APROVADO', 730, 'Aprovar operações solicitadas', 'Cliente estável com nicho bem definido', 'APROVADO'),
(9, '2024-01-16', 'Tiago Ramos', 'APROVADO', 790, 'Aprovar aumento de limite', 'Tecnologia em alta, cliente inovador', 'APROVADO'),
(10, '2024-01-25', 'Renata Dias', 'APROVADO_COM_RESTRICOES', 680, 'Aprovar com acompanhamento trimestral', 'Setor regulamentado, cliente em crescimento', 'APROVADO');

-- Inserção de Documentos
INSERT INTO documentos (cliente_id, tipo_documento, nome_arquivo, data_upload, status, observacoes) VALUES
(1, 'Contrato Social', 'contrato_social_tech_solutions.pdf', '2024-01-10', 'ATUALIZADO', 'Documento em dia'),
(1, 'Demonstrações Financeiras', 'df_tech_solutions_2023.pdf', '2024-01-15', 'ATUALIZADO', 'Balanço 2023'),
(1, 'Comprovantes', 'comprovantes_tech_solutions.zip', '2024-01-20', 'PENDENTE', 'Aguardando envio'),
(2, 'Contrato Social', 'contrato_social_alpha_industria.pdf', '2024-01-08', 'ATUALIZADO', 'Documento em dia'),
(2, 'Demonstrações Financeiras', 'df_alpha_industria_2023.pdf', '2024-01-12', 'ATUALIZADO', 'Balanço 2023'),
(3, 'Contrato Social', 'contrato_social_beta_comercio.pdf', '2024-01-22', 'ATUALIZADO', 'Documento em dia'),
(4, 'Contrato Social', 'contrato_social_delta_tech.pdf', '2024-01-14', 'ATUALIZADO', 'Documento em dia'),
(4, 'Demonstrações Financeiras', 'df_delta_tech_2023.pdf', '2024-01-18', 'ATUALIZADO', 'Balanço 2023'),
(5, 'Contrato Social', 'contrato_social_logistica_forte.pdf', '2024-01-16', 'ATUALIZADO', 'Documento em dia');

-- Inserção de Histórico de Transações
INSERT INTO historico_transacoes (cliente_id, data_transacao, tipo_transacao, valor, descricao, status) VALUES
(1, '2024-01-15 10:30:00', 'PAGAMENTO', 15000.00, 'Pagamento de fornecedor', 'CONCLUIDO'),
(1, '2024-01-16 14:20:00', 'RECEBIMENTO', 25000.00, 'Recebimento de cliente', 'CONCLUIDO'),
(1, '2024-01-17 09:15:00', 'TRANSFERENCIA', 5000.00, 'Transferência para conta investimento', 'CONCLUIDO'),
(2, '2024-01-15 11:00:00', 'PAGAMENTO', 50000.00, 'Pagamento de matéria-prima', 'CONCLUIDO'),
(2, '2024-01-16 16:30:00', 'RECEBIMENTO', 80000.00, 'Recebimento de cliente', 'CONCLUIDO'),
(3, '2024-01-15 13:45:00', 'PAGAMENTO', 8000.00, 'Pagamento de fornecedor', 'CONCLUIDO'),
(3, '2024-01-16 17:20:00', 'RECEBIMENTO', 12000.00, 'Recebimento de cliente', 'CONCLUIDO'),
(4, '2024-01-15 15:10:00', 'PAGAMENTO', 30000.00, 'Pagamento de funcionários', 'CONCLUIDO'),
(4, '2024-01-16 18:45:00', 'RECEBIMENTO', 45000.00, 'Recebimento de cliente', 'CONCLUIDO'),
(5, '2024-01-15 12:30:00', 'PAGAMENTO', 25000.00, 'Pagamento de combustível', 'CONCLUIDO');

-- Inserção de Alertas
INSERT INTO alertas (cliente_id, tipo_alerta, descricao, data_criacao, data_resolucao, status, prioridade) VALUES
(6, 'INADIMPLENCIA', 'Cliente com 15 dias de atraso no pagamento', '2024-01-20 09:00:00', NULL, 'ATIVO', 'ALTA'),
(6, 'REESTRUTURACAO', 'Necessária reestruturação financeira', '2024-01-22 14:30:00', NULL, 'ATIVO', 'MEDIA'),
(1, 'DOCUMENTACAO', 'Comprovantes pendentes de envio', '2024-01-25 11:15:00', NULL, 'ATIVO', 'BAIXA'),
(2, 'REAVALIACAO', 'Reavaliação de crédito necessária', '2024-01-28 16:45:00', NULL, 'ATIVO', 'MEDIA'),
(7, 'ACOMPANHAMENTO', 'Monitoramento mensal necessário', '2024-01-30 10:20:00', NULL, 'ATIVO', 'BAIXA');

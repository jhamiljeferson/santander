-- =====================================================
-- QUERIES ÚTEIS PARA ANÁLISE DO SISTEMA FINNSIGHT
-- =====================================================

-- 1. VISÃO GERAL DOS CLIENTES
-- =====================================================
SELECT 
    c.razao_social,
    c.nome_fantasia,
    c.cnpj,
    c.ramo_atividade,
    c.porte_empresa,
    c.faturamento_anual,
    s.score_santander,
    s.perfil_empresa,
    s.classificacao_risco,
    g.nome as gerente
FROM clientes c
LEFT JOIN scores s ON c.id = s.cliente_id
LEFT JOIN relacionamentos r ON c.id = r.cliente_id
LEFT JOIN gerentes g ON r.gerente_id = g.id
WHERE r.status = 'ATIVO'
ORDER BY s.score_santander DESC;

-- 2. ANÁLISE DE RISCO POR SETOR
-- =====================================================
SELECT 
    c.ramo_atividade,
    COUNT(*) as total_clientes,
    AVG(s.score_santander) as score_medio,
    AVG(c.faturamento_anual) as faturamento_medio,
    SUM(CASE WHEN s.classificacao_risco = 'BAIXO' THEN 1 ELSE 0 END) as baixo_risco,
    SUM(CASE WHEN s.classificacao_risco = 'MEDIO' THEN 1 ELSE 0 END) as medio_risco,
    SUM(CASE WHEN s.classificacao_risco = 'ALTO' THEN 1 ELSE 0 END) as alto_risco
FROM clientes c
JOIN scores s ON c.id = s.cliente_id
GROUP BY c.ramo_atividade
ORDER BY score_medio DESC;

-- 3. PERFORMANCE FINANCEIRA POR REGIÃO
-- =====================================================
SELECT 
    e.regiao,
    COUNT(DISTINCT c.id) as total_clientes,
    SUM(f.faturamento) as faturamento_total,
    AVG(f.faturamento) as faturamento_medio,
    AVG(f.margem_lucro) as margem_lucro_media
FROM faturamento_mensal f
JOIN clientes c ON f.cliente_id = c.id
JOIN enderecos e ON c.id = e.cliente_id
WHERE f.ano = 2024
GROUP BY e.regiao
ORDER BY faturamento_total DESC;

-- 4. ANÁLISE DE PRODUTOS BANCÁRIOS
-- =====================================================
SELECT 
    pb.nome as produto,
    pb.tipo,
    COUNT(cp.id) as total_contratos,
    SUM(cp.valor_contratado) as valor_total_contratado,
    SUM(cp.valor_utilizado) as valor_total_utilizado,
    AVG(cp.taxa_juros) as taxa_media
FROM produtos_bancarios pb
LEFT JOIN contratos_produtos cp ON pb.id = cp.produto_id
WHERE cp.status = 'ATIVO' OR cp.status IS NULL
GROUP BY pb.id, pb.nome, pb.tipo
ORDER BY total_contratos DESC;

-- 5. CLIENTES COM MAIOR POTENCIAL DE CRESCIMENTO
-- =====================================================
SELECT 
    c.razao_social,
    c.faturamento_anual,
    s.score_santander,
    s.perfil_empresa,
    i.saldo_medio_conta,
    i.limite_credito_disponivel,
    (i.limite_credito_disponivel - i.saldo_medio_conta) as potencial_utilizacao
FROM clientes c
JOIN scores s ON c.id = s.cliente_id
JOIN indicadores_financeiros i ON c.id = i.cliente_id
WHERE s.perfil_empresa = 'EXPANSAO'
    AND s.score_santander >= 700
    AND i.limite_credito_disponivel > i.saldo_medio_conta
ORDER BY potencial_utilizacao DESC;

-- 6. ALERTAS E MONITORAMENTO
-- =====================================================
SELECT 
    c.razao_social,
    a.tipo_alerta,
    a.descricao,
    a.prioridade,
    a.data_criacao,
    s.score_santander,
    g.nome as gerente_responsavel
FROM alertas a
JOIN clientes c ON a.cliente_id = c.id
JOIN scores s ON c.id = s.cliente_id
JOIN relacionamentos r ON c.id = r.cliente_id
JOIN gerentes g ON r.gerente_id = g.id
WHERE a.status = 'ATIVO'
ORDER BY 
    CASE a.prioridade 
        WHEN 'ALTA' THEN 1 
        WHEN 'MEDIA' THEN 2 
        WHEN 'BAIXA' THEN 3 
    END,
    a.data_criacao DESC;

-- 7. ANÁLISE DE SAZONALIDADE
-- =====================================================
SELECT 
    f.mes,
    AVG(f.faturamento) as faturamento_medio,
    AVG(f.receita) as receita_media,
    AVG(f.custos) as custos_medios,
    AVG(f.margem_lucro) as margem_lucro_media,
    COUNT(DISTINCT f.cliente_id) as clientes_ativos
FROM faturamento_mensal f
WHERE f.ano = 2024
GROUP BY f.mes
ORDER BY f.mes;

-- 8. COMPARAÇÃO DE PERFORMANCE ENTRE PERFIS
-- =====================================================
SELECT 
    s.perfil_empresa,
    COUNT(c.id) as total_clientes,
    AVG(s.score_santander) as score_medio,
    AVG(c.faturamento_anual) as faturamento_medio,
    AVG(i.saldo_medio_conta) as saldo_medio,
    AVG(i.volume_operacoes_credito) as volume_credito_medio,
    SUM(CASE WHEN i.inadimplencia = true THEN 1 ELSE 0 END) as total_inadimplentes
FROM clientes c
JOIN scores s ON c.id = s.cliente_id
JOIN indicadores_financeiros i ON c.id = i.cliente_id
GROUP BY s.perfil_empresa
ORDER BY score_medio DESC;

-- 9. ANÁLISE DE RELACIONAMENTO COM O BANCO
-- =====================================================
SELECT 
    c.razao_social,
    DATEDIFF(CURRENT_DATE, r.data_inicio) as dias_relacionamento,
    g.nome as gerente,
    g.especialidade,
    COUNT(cp.id) as produtos_contratados,
    SUM(cp.valor_contratado) as valor_total_contratado
FROM clientes c
JOIN relacionamentos r ON c.id = r.cliente_id
JOIN gerentes g ON r.gerente_id = g.id
LEFT JOIN contratos_produtos cp ON c.id = cp.cliente_id AND cp.status = 'ATIVO'
WHERE r.status = 'ATIVO'
GROUP BY c.id, c.razao_social, r.data_inicio, g.nome, g.especialidade
ORDER BY dias_relacionamento DESC;

-- 10. INDICADORES DE QUALIDADE DO PORTFÓLIO
-- =====================================================
SELECT 
    COUNT(*) as total_clientes,
    AVG(s.score_santander) as score_medio_portfolio,
    SUM(CASE WHEN s.classificacao_risco = 'BAIXO' THEN 1 ELSE 0 END) as clientes_baixo_risco,
    SUM(CASE WHEN s.classificacao_risco = 'MEDIO' THEN 1 ELSE 0 END) as clientes_medio_risco,
    SUM(CASE WHEN s.classificacao_risco = 'ALTO' THEN 1 ELSE 0 END) as clientes_alto_risco,
    ROUND(
        (SUM(CASE WHEN s.classificacao_risco = 'BAIXO' THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2
    ) as percentual_baixo_risco,
    SUM(CASE WHEN i.inadimplencia = true THEN 1 ELSE 0 END) as total_inadimplentes,
    ROUND(
        (SUM(CASE WHEN i.inadimplencia = true THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2
    ) as percentual_inadimplencia
FROM clientes c
JOIN scores s ON c.id = s.cliente_id
JOIN indicadores_financeiros i ON c.id = i.cliente_id;

-- 11. ANÁLISE DE CRESCIMENTO ANUAL
-- =====================================================
SELECT 
    c.razao_social,
    c.ramo_atividade,
    c.faturamento_anual as faturamento_2023,
    SUM(CASE WHEN f.ano = 2024 THEN f.faturamento ELSE 0 END) as faturamento_2024,
    ROUND(
        ((SUM(CASE WHEN f.ano = 2024 THEN f.faturamento ELSE 0 END) - c.faturamento_anual) * 100.0 / c.faturamento_anual), 2
    ) as crescimento_percentual
FROM clientes c
LEFT JOIN faturamento_mensal f ON c.id = f.cliente_id AND f.ano = 2024
GROUP BY c.id, c.razao_social, c.ramo_atividade, c.faturamento_anual
HAVING faturamento_2024 > 0
ORDER BY crescimento_percentual DESC;

-- 12. MONITORAMENTO DE DOCUMENTAÇÃO
-- =====================================================
SELECT 
    c.razao_social,
    COUNT(d.id) as total_documentos,
    SUM(CASE WHEN d.status = 'ATUALIZADO' THEN 1 ELSE 0 END) as documentos_atualizados,
    SUM(CASE WHEN d.status = 'PENDENTE' THEN 1 ELSE 0 END) as documentos_pendentes,
    ROUND(
        (SUM(CASE WHEN d.status = 'ATUALIZADO' THEN 1 ELSE 0 END) * 100.0 / COUNT(d.id)), 2
    ) as percentual_atualizado
FROM clientes c
LEFT JOIN documentos d ON c.id = d.cliente_id
GROUP BY c.id, c.razao_social
HAVING total_documentos > 0
ORDER BY percentual_atualizado ASC;

-- 13. ANÁLISE DE CONCENTRAÇÃO GEOGRÁFICA
-- =====================================================
SELECT 
    e.estado,
    e.regiao,
    COUNT(c.id) as total_clientes,
    SUM(c.faturamento_anual) as faturamento_total,
    AVG(s.score_santander) as score_medio,
    SUM(CASE WHEN s.classificacao_risco = 'BAIXO' THEN 1 ELSE 0 END) as baixo_risco,
    SUM(CASE WHEN s.classificacao_risco = 'MEDIO' THEN 1 ELSE 0 END) as medio_risco,
    SUM(CASE WHEN s.classificacao_risco = 'ALTO' THEN 1 ELSE 0 END) as alto_risco
FROM clientes c
JOIN enderecos e ON c.id = e.cliente_id
JOIN scores s ON c.id = s.cliente_id
GROUP BY e.estado, e.regiao
ORDER BY faturamento_total DESC;

-- 14. ANÁLISE DE PRODUTIVIDADE DOS GERENTES
-- =====================================================
SELECT 
    g.nome as gerente,
    g.especialidade,
    COUNT(DISTINCT r.cliente_id) as total_clientes,
    AVG(s.score_santander) as score_medio_portfolio,
    SUM(c.faturamento_anual) as faturamento_total_portfolio,
    AVG(c.faturamento_anual) as faturamento_medio_por_cliente,
    SUM(CASE WHEN s.classificacao_risco = 'BAIXO' THEN 1 ELSE 0 END) as clientes_baixo_risco,
    SUM(CASE WHEN s.classificacao_risco = 'ALTO' THEN 1 ELSE 0 END) as clientes_alto_risco
FROM gerentes g
LEFT JOIN relacionamentos r ON g.id = r.gerente_id AND r.status = 'ATIVO'
LEFT JOIN clientes c ON r.cliente_id = c.id
LEFT JOIN scores s ON c.id = s.cliente_id
GROUP BY g.id, g.nome, g.especialidade
ORDER BY faturamento_total_portfolio DESC;

-- 15. ANÁLISE DE TENDÊNCIAS TEMPORAIS
-- =====================================================
SELECT 
    f.ano,
    f.mes,
    COUNT(DISTINCT f.cliente_id) as clientes_ativos,
    SUM(f.faturamento) as faturamento_total,
    AVG(f.faturamento) as faturamento_medio,
    AVG(f.margem_lucro) as margem_lucro_media,
    SUM(f.receita) as receita_total,
    SUM(f.custos) as custos_totais
FROM faturamento_mensal f
GROUP BY f.ano, f.mes
ORDER BY f.ano DESC, f.mes DESC;

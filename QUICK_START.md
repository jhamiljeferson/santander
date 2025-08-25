# 🚀 Guia de Início Rápido - FinSight

## ⚡ Execução em 3 Passos

### 1. **Verificar Pré-requisitos**
```bash
# Verificar Java
java -version  # Deve ser Java 17+

# Verificar Maven
mvn -version   # Deve ser Maven 3.6+
```

### 2. **Executar o Projeto**
```bash
# Na pasta raiz do projeto
mvn spring-boot:run
```

### 3. **Acessar a Aplicação**
- 🌐 **Frontend**: http://localhost:8080
- 🗄️ **Console H2**: http://localhost:8080/h2-console

## 🔐 Acesso ao Banco H2

**URL**: `jdbc:h2:mem:testdb`  
**Usuário**: `sa`  
**Senha**: `password`  
**Driver**: `org.h2.Driver`

## 📊 Dados Disponíveis

O banco já vem populado com:
- ✅ 15 Clientes PJ
- ✅ 10 Gerentes
- ✅ Dados de faturamento 2024
- ✅ Scores e classificações
- ✅ Produtos bancários
- ✅ Histórico de transações

## 🎯 Funcionalidades para Testar

### Dashboard Principal
- Gráficos de faturamento
- Análise de sazonalidade
- Distribuição regional

### Lista de Clientes
- Filtros por perfil
- Alternância grid/lista
- Busca por nome/CNPJ

### Console H2
- Visualizar todas as tabelas
- Executar consultas SQL
- Analisar relacionamentos

## 🔍 Consultas Rápidas para Testar

```sql
-- Ver todos os clientes
SELECT * FROM clientes;

-- Clientes por score
SELECT razao_social, score_santander FROM scores s 
JOIN clientes c ON s.cliente_id = c.id 
ORDER BY score_santander DESC;

-- Faturamento por região
SELECT regiao, SUM(faturamento) FROM faturamento_mensal f
JOIN clientes c ON f.cliente_id = c.id
JOIN enderecos e ON c.id = e.cliente_id
WHERE ano = 2024 GROUP BY regiao;
```

## 🛠️ Solução de Problemas

### Erro de Porta
```bash
# Se a porta 8080 estiver ocupada
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8081"
```

### Erro de Java
```bash
# Verificar versão do Java
java -version

# Se necessário, definir JAVA_HOME
export JAVA_HOME=/path/to/java17
```

### Erro de Maven
```bash
# Limpar e reinstalar dependências
mvn clean install
mvn spring-boot:run
```

## 📱 Testando no Navegador

1. **Abrir** http://localhost:8080
2. **Navegar** entre Dashboard e Clientes
3. **Testar** filtros e busca
4. **Verificar** responsividade
5. **Acessar** console H2 para dados

## 🎨 Personalizações

### Alterar Porta
```properties
# application.properties
server.port=8081
```

### Alterar Banco
```properties
# application.properties
spring.datasource.url=jdbc:h2:file:./finsight_db
```

### Modo de Desenvolvimento
```bash
mvn spring-boot:run -Dspring.profiles.active=dev
```

## 📚 Próximos Passos

1. **Explorar** todas as funcionalidades
2. **Testar** diferentes cenários
3. **Modificar** dados no console H2
4. **Personalizar** frontend
5. **Implementar** novas features

---

**🎉 Pronto! O FinSight está rodando e pronto para uso!**

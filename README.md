# E-Commerce Microsserviços

Sistema de e-commerce baseado em arquitetura de microsserviços.

## Serviços

| Serviço | Porta | Banco de Dados | Descrição |
|---------|-------|---------------|-----------|
| Product Service | 3001 | db_products | Catálogo de produtos |
| User Service | 3002 | db_users | Gestão de usuários |
| Inventory Service | 3003 | db_inventory | Controle de estoque |
| Payment Service | 3004 | db_payments | Simulação de pagamento |
| Order Service | 3005 | db_orders | Orquestração de pedidos |

## Pré-requisitos

- Node.js >= 18
- MySQL >= 8.0

## Instalação

### 1. Criar os bancos de dados

Execute os scripts SQL de cada serviço na ordem:

```bash
mysql -u root -p < product-service/init.sql
mysql -u root -p < user-service/init.sql
mysql -u root -p < inventory-service/init.sql
mysql -u root -p < payment-service/init.sql
mysql -u root -p < order-service/init.sql
```

### 2. Configurar variáveis de ambiente (opcional)

Cada serviço aceita as variáveis:
- `DB_HOST` (padrão: localhost)
- `DB_USER` (padrão: root)
- `DB_PASSWORD` (padrão: vazio)
- `PORT` (padrão: porta do serviço)

### 3. Instalar dependências e iniciar

```bash
# Em terminais separados:
cd product-service && npm install && npm start
cd user-service && npm install && npm start
cd inventory-service && npm install && npm start
cd payment-service && npm install && npm start
cd order-service && npm install && npm start
```

## Fluxo de Teste Completo

### Cenário 1 - Sucesso

```bash
# 1. Criar produto
curl -X POST http://localhost:3001/products -H "Content-Type: application/json" \
  -d '{"name": "Notebook", "description": "Notebook Gamer", "price": 5000.00}'

# 2. Adicionar estoque
curl -X PUT http://localhost:3003/inventory/1 -H "Content-Type: application/json" \
  -d '{"quantity": 10}'

# 3. Criar usuário
curl -X POST http://localhost:3002/users -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@email.com"}'

# 4. Criar pedido (verifica estoque, processa pagamento, atualiza estoque)
curl -X POST http://localhost:3005/orders -H "Content-Type: application/json" \
  -d '{"user_id": 1, "items": [{"product_id": 1, "quantity": 2}]}'

# 5. Consultar pedido
curl http://localhost:3005/orders/1
```

### Cenário 2 - Falha (estoque insuficiente)

```bash
curl -X POST http://localhost:3005/orders -H "Content-Type: application/json" \
  -d '{"user_id": 1, "items": [{"product_id": 1, "quantity": 999}]}'
```

## Arquitetura

```
[Cliente] → POST /orders → [Order Service :3005]
                              ├─→ GET /users/{id}        → [User Service :3002]
                              ├─→ GET /products/{id}     → [Product Service :3001]
                              ├─→ GET /inventory/{id}    → [Inventory Service :3003]
                              ├─→ POST /payments         → [Payment Service :3004]
                              └─→ PUT /inventory/{id}    → [Inventory Service :3003]
```

Cada serviço possui seu próprio banco MySQL, garantindo isolamento de dados.
A comunicação entre serviços ocorre exclusivamente via REST HTTP.

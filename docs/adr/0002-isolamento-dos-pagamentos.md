# Isolar pedidos VETEX no webhook Asaas existente

As cobranças da imersão compartilham a conta Asaas com as consultas, mas seus compradores, pedidos e direitos pertencem a tabelas próprias. A referência `VETEX_2027_` identifica os pedidos e os encaminha para um serviço exclusivo, antes de qualquer processamento de consultas ou assinaturas.

Foi mantido o endpoint autenticado existente para evitar configurar outro webhook que também receberia eventos da mesma conta. Identificar somente pela descrição seria frágil: ela pode ser alterada ou omitida. O serviço verifica o estado atual da cobrança no Asaas, sua referência, cliente, valor e modalidade; não utiliza os modelos de pagamento de consultas.

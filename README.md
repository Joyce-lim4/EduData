# EduData

Projeto desenvolvido para demonstrar o uso de containers com Docker.

## Tecnologias

- Node.js
- Docker

## Como executar

1. Construir a imagem:

```bash
docker build -t edudata .
```

2. Executar o container:

```bash
docker run -p 3000:3000 edudata
```

3. Abrir no navegador:

http://localhost:3000

## Estrutura

- Dockerfile
- Server.js
- package.json
- docker-compose.yml
- banco.sql
- uploads
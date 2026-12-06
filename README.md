# Helpdesk Chamados

Sistema simples de chamados de suporte (helpdesk) em C#, feito para estudar desenvolvimento de API, testes, Docker e CI/CD.

## O que ele faz

Um usuário abre um chamado (ex.: "Computador nao liga"), e a equipe de suporte consulta a fila. O sistema registra automaticamente o número, o status **Aberto** e a data de abertura.

## Tela

![Tela do Helpdesk](docs/tela.png)

## Tecnologias

- C# / .NET 10 (Minimal API)
- HTML, CSS e JavaScript (tela web)
- xUnit (testes automatizados)
- Docker (build em duas etapas)
- GitHub Actions (CI/CD)
- GitHub Container Registry (ghcr.io)

## Rotas da API

| Método | Rota | O que faz |
|--------|------|-----------|
| GET | /health | Verifica se a API está viva |
| GET | /chamados | Lista todos os chamados |
| GET | /chamados/{id} | Busca um chamado pelo número |
| POST | /chamados | Abre um novo chamado |

## Exemplo de uso

Abrir um chamado:

    curl -X POST http://localhost:8080/chamados -H "Content-Type: application/json" -d '{"titulo":"Computador nao liga","descricao":"Setor financeiro","prioridade":"Alta"}'

Resposta:

    {"id":1,"titulo":"Computador nao liga","descricao":"Setor financeiro","prioridade":"Alta","status":"Aberto","dataAbertura":"..."}

## Como rodar com Docker

    docker run -p 8080:8080 ghcr.io/du-dusnt/helpdesk-chamados:latest

## Pipeline (CI/CD)

A cada push na branch main, o GitHub Actions:

1. Compila o projeto e roda os testes (job `build-test`)
2. Se tudo passar, constrói a imagem Docker e publica no ghcr.io (job `docker`)

## Testes

    dotnet test

## Limitações e próximos passos

- Os chamados ficam **em memória**: ao reiniciar a API, eles são perdidos.
- Próximo passo: guardar os dados em banco (SQLite com EF Core).
- Futuro: atualizar o status do chamado (em atendimento, resolvido) e validar os campos.

## Sobre

Projeto de estudo feito por Eduardo Rodrigues dos Santos, estudante de Gestão da Tecnologia da Informação, como segundo projeto do portfólio de suporte e infraestrutura.

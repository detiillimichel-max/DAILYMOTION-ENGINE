# DAILYMOTION-ENGINE

Motor independente para descobrir, normalizar e distribuir metadados públicos de vídeos do Dailymotion aos PWAs da família OIO.

## Estado atual

- [x] Repositório independente criado.
- [x] Consulta pública da API Legacy testada manualmente no navegador.
- [x] Campos de título, ID, duração, URL, miniatura e canal observados no retorno.
- [x] Primeiro endpoint proxy preparado para implantação na Vercel.
- [ ] Validar o endpoint publicado na Vercel.
- [ ] Testar o player oficial incorporado.
- [ ] Implementar persistência, cache e atualização incremental.
- [ ] Adicionar filtros editoriais para filmes, séries, desenhos e documentários.

## Arquitetura inicial

- `api/videos.js`: endpoint serverless que consulta o catálogo público e normaliza os resultados.
- `docs/architecture.md`: arquitetura, limites e regras de integração.
- `package.json`: metadados e comandos do projeto.
- `.gitignore`: arquivos locais que não devem entrar no Git.

## Endpoint após implantação na Vercel

```text
GET /api/videos?q=filmes&limit=10&page=1
```

Parâmetros:
- `q`: termo de pesquisa (obrigatório).
- `limit`: 1 a 100 (padrão 20).
- `page`: página a consultar (padrão 1).

O endpoint devolve somente metadados e um endereço de incorporação sugerido. A reprodução precisa ser validada separadamente no player oficial.

## Desenvolvimento local

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

O comando de desenvolvimento usa a Vercel CLI. Para testar funções localmente, instale a CLI com `npm i -g vercel` e execute `vercel dev`.

## Segurança e direitos

- Não há segredo ou token embutido no código.
- O motor não baixa nem armazena arquivos de vídeo.
- Vídeo público não significa autorização automática para redistribuição.
- Restrições de incorporação, disponibilidade, território e direitos devem ser respeitadas.
- O catálogo deve ser filtrado e moderado antes de ser exibido aos usuários.

## Implantação

Importe este repositório na Vercel usando as configurações padrão de projeto Node.js. Nenhuma variável secreta é necessária para o teste inicial da consulta pública.
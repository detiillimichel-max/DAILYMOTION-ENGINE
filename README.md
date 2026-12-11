# DAILYMOTION-ENGINE

Motor independente para descobrir, normalizar e distribuir metadados públicos de vídeos do Dailymotion aos PWAs da família OIO.

## Estado atual

- [x] Repositório independente criado.
- [x] Consulta pública da API Legacy testada manualmente no navegador.
- [x] Interface responsiva de pesquisa e cards.
- [x] Endpoint serverless para pesquisar e normalizar metadados.
- [x] Cards abrem a página original do vídeo no Dailymotion em nova aba.
- [ ] Validar a experiência de abertura em diferentes dispositivos.
- [ ] Implementar persistência, cache e atualização incremental.
- [ ] Adicionar filtros editoriais para filmes, séries, desenhos e documentários.

## Arquitetura

- `index.html`: estrutura da interface.
- `style.css`: aparência responsiva dos cards e da página.
- `app.js`: pesquisa, paginação e navegação para os vídeos originais.
- `api/videos.js`: endpoint serverless que consulta o catálogo público.
- `docs/architecture.md`: arquitetura, limites e regras de integração.

## Endpoint

```text
GET /api/videos?q=filmes&limit=10&page=1
```

O endpoint retorna metadados. Ao tocar em um card, o aplicativo abre a página original do vídeo em uma nova aba. A reprodução ocorre no site/aplicativo do Dailymotion, sujeita à disponibilidade e às permissões do conteúdo.

## Segurança e direitos

- O motor não baixa nem armazena arquivos de vídeo.
- Vídeo público não significa autorização automática para redistribuição.
- Restrições de incorporação, disponibilidade, território e direitos devem ser respeitadas.
- O catálogo deve ser filtrado e moderado antes de ser exibido aos usuários.

## Desenvolvimento

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

O comando usa a Vercel CLI.

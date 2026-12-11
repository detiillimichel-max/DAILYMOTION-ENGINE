# Arquitetura inicial

## Objetivo

Oferecer um único serviço de descoberta e normalização de metadados públicos do Dailymotion para vários PWAs, sem acoplar a lógica de cada aplicativo à API de origem.

## Fluxo

1. O PWA chama `/api/videos?q=...`.
2. A função serverless valida método e parâmetros.
3. O servidor consulta `https://api.dailymotion.com/videos`.
4. A resposta é normalizada para um contrato estável.
5. O PWA apresenta o card e, após ação do usuário, pode abrir o player oficial incorporado.

## Contrato do card

- `id`: identificador do vídeo no Dailymotion.
- `title`: título retornado pela plataforma.
- `duration`: duração em segundos, quando fornecida.
- `url`: URL original.
- `thumbnail`: miniatura retornada pela plataforma.
- `channel`: nome público do canal, quando fornecido.
- `provider`: sempre `dailymotion`.
- `embedUrl`: endereço de incorporação sugerido a partir do ID.

## Limitações conhecidas

- O teste manual confirmou que a API Legacy respondeu sem credencial no ambiente testado; isso não garante disponibilidade ou estabilidade futura.
- O parâmetro `total` observado no teste foi 1000. Não interpretar como total global de vídeos da plataforma.
- Resultados de busca podem incluir trechos, trailers e vídeos curtos; duração não comprova que um conteúdo seja completo.
- A consulta de metadados não comprova que o vídeo permita incorporação ou esteja disponível em todos os países.
- O player oficial ainda precisa de teste real em navegador e PWA.
- A API v2 e os requisitos de autenticação devem ser avaliados separadamente.

## Próximas evoluções

1. Validar implantação e CORS.
2. Validar player incorporado para vídeos públicos elegíveis.
3. Criar filtros editoriais sem afirmar direitos ou completude automaticamente.
4. Adicionar cache persistente e deduplicação por ID.
5. Criar tarefas incrementais de atualização e monitoramento de disponibilidade.
6. Documentar limites de uso e política de respeito às regras do Dailymotion.

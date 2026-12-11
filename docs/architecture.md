# Arquitetura inicial

## Objetivo

Oferecer um serviço independente de descoberta e normalização de metadados públicos do Dailymotion para vários PWAs.

## Fluxo

1. O PWA chama `/api/videos?q=...`.
2. A função serverless valida método e parâmetros.
3. O servidor consulta a API pública Legacy do Dailymotion.
4. A resposta é normalizada para um contrato estável.
5. O PWA apresenta os cards.
6. Ao tocar em um card, o navegador abre a página original do vídeo em nova aba.

## Contrato do card

- `id`: identificador do vídeo.
- `title`: título.
- `duration`: duração em segundos.
- `url`: URL original retornada pela plataforma.
- `thumbnail`: miniatura.
- `channel`: nome público do canal.
- `provider`: `dailymotion`.
- `embedUrl`: campo legado mantido na resposta da API, mas não usado pela interface.

## Limitações

- Resultados de busca podem incluir trechos, trailers e vídeos curtos; duração não comprova que um conteúdo seja completo.
- A consulta de metadados não comprova disponibilidade, direitos ou permissão de incorporação.
- A reprodução é delegada à página original do Dailymotion; não é feita dentro do PWA.
- A API Legacy pode sofrer alterações ou limites impostos pelo provedor.

## Próximas evoluções

1. Validar abertura externa em Android e desktop.
2. Adicionar cache persistente e deduplicação por ID.
3. Criar filtros editoriais.
4. Implementar atualização incremental.

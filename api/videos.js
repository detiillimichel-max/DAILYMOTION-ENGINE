const ALLOWED_FIELDS = [
  "id",
  "title",
  "duration",
  "url",
  "thumbnail_360_url",
  "owner.screenname"
].join(",");

function sendJson(res, status, payload) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=900, stale-while-revalidate=3600");
  res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    sendJson(res, 405, { error: "method_not_allowed" });
    return;
  }

  const q = String(req.query.q || "").trim();
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit || "20", 10) || 20));
  const page = Math.max(1, Number.parseInt(req.query.page || "1", 10) || 1);

  if (!q) {
    sendJson(res, 400, {
      error: "missing_query",
      message: "Informe o termo de pesquisa no parâmetro q."
    });
    return;
  }

  if (q.length > 120) {
    sendJson(res, 400, {
      error: "query_too_long",
      message: "O termo de pesquisa deve ter no máximo 120 caracteres."
    });
    return;
  }

  const upstream = new URL("https://api.dailymotion.com/videos");
  upstream.searchParams.set("search", q);
  upstream.searchParams.set("limit", String(limit));
  upstream.searchParams.set("page", String(page));
  upstream.searchParams.set("fields", ALLOWED_FIELDS);

  try {
    const response = await fetch(upstream, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(12000)
    });

    const body = await response.json().catch(() => null);

    if (!response.ok) {
      sendJson(res, response.status, {
        error: "dailymotion_upstream_error",
        upstream_status: response.status,
        message: body?.error?.message || "A consulta ao Dailymotion não foi concluída."
      });
      return;
    }

    const list = Array.isArray(body?.list) ? body.list : [];
    const videos = list.map((video) => ({
      id: video.id || null,
      title: video.title || "Vídeo sem título",
      duration: Number.isFinite(video.duration) ? video.duration : null,
      url: video.url || null,
      thumbnail: video.thumbnail_360_url || null,
      channel: video["owner.screenname"] || null,
      provider: "dailymotion",
      embedUrl: video.id
        ? `https://www.dailymotion.com/embed/video/${encodeURIComponent(video.id)}`
        : null
    }));

    sendJson(res, 200, {
      provider: "dailymotion",
      query: q,
      page: body?.page ?? page,
      limit: body?.limit ?? limit,
      total: body?.total ?? null,
      has_more: Boolean(body?.has_more),
      count: videos.length,
      videos
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError";
    sendJson(res, timedOut ? 504 : 502, {
      error: timedOut ? "upstream_timeout" : "upstream_unavailable",
      message: timedOut
        ? "O Dailymotion demorou demais para responder."
        : "Não foi possível consultar o catálogo do Dailymotion."
    });
  }
}

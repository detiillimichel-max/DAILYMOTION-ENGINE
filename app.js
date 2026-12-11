const form = document.querySelector("#search-form");
const input = document.querySelector("#query");
const results = document.querySelector("#results");
const message = document.querySelector("#message");
const count = document.querySelector("#result-count");
const loadMore = document.querySelector("#load-more");
const searchButton = document.querySelector("#search-button");
const dialog = document.querySelector("#player-dialog");
const playerFrame = document.querySelector("#player-frame");
const playerTitle = document.querySelector("#player-title");
const closePlayer = document.querySelector("#close-player");

let currentQuery = "";
let currentPage = 1;
let hasMore = false;
let busy = false;

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return hours
    ? [hours, String(minutes).padStart(2, "0"), String(secs).padStart(2, "0")].join(":")
    : [minutes, String(secs).padStart(2, "0")].join(":");
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function makeCard(video) {
  const card = document.createElement("article");
  card.className = "video-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Reproduzir ${video.title || "vídeo"}`);

  const thumb = document.createElement("div");
  thumb.className = "thumb";
  if (video.thumbnail) {
    const image = document.createElement("img");
    image.src = video.thumbnail;
    image.alt = "";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    thumb.append(image);
  }
  if (video.duration) {
    const duration = document.createElement("span");
    duration.className = "duration";
    duration.textContent = formatDuration(video.duration);
    thumb.append(duration);
  }

  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = video.title || "Vídeo sem título";
  const channel = document.createElement("p");
  channel.className = "channel";
  channel.textContent = video.channel ? `Por ${video.channel}` : "Dailymotion";
  const play = document.createElement("span");
  play.className = "play-label";
  play.textContent = "▶ Assistir";
  body.append(title, channel, play);
  card.append(thumb, body);

  const open = () => openPlayer(video);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
  return card;
}

function openPlayer(video) {
  if (!video.id || !video.embedUrl) {
    showMessage("Este resultado não possui identificador para abrir o player.", true);
    return;
  }
  playerTitle.textContent = video.title || "Vídeo do Dailymotion";
  playerFrame.src = video.embedUrl;
  dialog.showModal();
}

function closeDialog() {
  playerFrame.src = "about:blank";
  dialog.close();
}

async function searchVideos({append = false} = {}) {
  if (busy) return;
  const query = input.value.trim();
  if (!query) {
    showMessage("Digite um assunto para pesquisar.");
    return;
  }

  if (!append) {
    currentQuery = query;
    currentPage = 1;
    results.replaceChildren();
    count.textContent = "";
    loadMore.hidden = true;
  }

  busy = true;
  searchButton.disabled = true;
  loadMore.disabled = true;
  showMessage(append ? "Carregando mais resultados..." : "Consultando o catálogo público...");
  try {
    const params = new URLSearchParams({
      q: currentQuery,
      limit: "24",
      page: String(currentPage)
    });
    const response = await fetch(`/api/videos?${params}`, {
      headers: { Accept: "application/json" }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Falha ao consultar o catálogo.");

    const fragment = document.createDocumentFragment();
    for (const video of data.videos || []) fragment.append(makeCard(video));
    results.append(fragment);

    const shown = results.children.length;
    count.textContent = `${shown} exibidos${data.total ? ` · ${data.total} resultados informados` : ""}`;
    hasMore = Boolean(data.has_more);
    currentPage += 1;
    loadMore.hidden = !hasMore;
    showMessage(data.videos?.length
      ? "Toque em um card para tentar reproduzir pelo player oficial."
      : "Nenhum resultado encontrado para esta pesquisa.");
  } catch (error) {
    showMessage(error.message || "Não foi possível carregar os vídeos.", true);
  } finally {
    busy = false;
    searchButton.disabled = false;
    loadMore.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  searchVideos();
});
loadMore.addEventListener("click", () => searchVideos({append: true}));
document.querySelectorAll("[data-query]").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.query;
    searchVideos();
  });
});
closePlayer.addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener("close", () => {
  playerFrame.src = "about:blank";
});

searchVideos();

(() => {
  const list = document.querySelector("#youtube-uploads");
  if (!list) return;

  const feed = "https://raw.githubusercontent.com/Somesh-Thakur/kargil-realtor/video-feed/youtube.json";
  const received = new Set();

  function createCard(video) {
    if (typeof video?.id !== "string" || !/^[\w-]{11}$/.test(video.id) ||
        typeof video.title !== "string" || !video.title.trim() || received.has(video.id)) return null;
    received.add(video.id);

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "youtube-upload";
    link.href = "https://www.youtube.com/watch?v=" + video.id;
    link.target = "_blank";
    link.rel = "noopener";
    const image = document.createElement("img");
    image.src = "https://i.ytimg.com/vi/" + video.id + "/mqdefault.jpg";
    image.alt = "";
    image.width = 320;
    image.height = 180;
    image.loading = "lazy";
    const title = document.createElement("span");
    title.textContent = video.title;
    link.append(image, title);
    item.append(link);
    return item;
  }

  fetch(feed, { credentials: "omit" })
    .then(response => response.ok ? response.json() : null)
    .then(videos => {
      if (!Array.isArray(videos)) return;
      const cards = videos.slice(0, 3).map(createCard).filter(Boolean);
      if (cards.length === 3) list.replaceChildren(...cards);
    })
    .catch(() => {
      // The embedded HTML links remain available if the feed cannot be loaded.
    });
})();

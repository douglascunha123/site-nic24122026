(() => {
  const $ = id => document.getElementById(id);
  const screens = ["welcome", "album", "ending", "surprise"];
  let screen = "welcome", index = 0, request = 0;
  const pad = n => String(n).padStart(2, "0");
  function show(id, focusTarget) {
    screen = id;
    screens.forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo({top: 0, behavior: "instant"});
    if (focusTarget) requestAnimationFrame(() => focusTarget.focus({preventScroll: true}));
  }
  function render() {
    const item = memories[index];
    if (!item) return;
    const total = memories.length;
    $("count").textContent = pad(index + 1) + " / " + pad(total);
    $("memory-number").textContent = pad(index + 1);
    $("photo-number").textContent = pad(index + 1) + " / " + pad(total);
    $("album-title").textContent = item.title;
    $("quote").textContent = "“" + item.phrase + "”";
    $("prev").disabled = index === 0;
    $("next").firstChild.textContent = index === total - 1 ? "CONCLUIR ÁLBUM " : "PRÓXIMA LEMBRANÇA ";
    const progress = Math.round((index + 1) / total * 100);
    $("bar").style.width = progress + "%";
    document.querySelector(".progress").setAttribute("aria-valuenow", progress);
    const photo = $("photo");
    photo.className = "";
    photo.removeAttribute("src");
    photo.alt = item.description || "Fotografia da lembrança " + (index + 1);
    $("loading").hidden = false;
    $("photo-error").hidden = true;
    const current = ++request;
    const preload = new Image();
    preload.onload = () => {
      if (current !== request) return;
      photo.src = item.path;
      photo.className = "ready enter-" + ["fade", "slide", "zoom"][index % 3];
      $("loading").hidden = true;
    };
    preload.onerror = () => {
      if (current !== request) return;
      $("loading").hidden = true;
      $("photo-error").hidden = false;
    };
    preload.src = item.path;
    const copy = $("memory-copy");
    copy.classList.remove("animate");
    void copy.offsetWidth;
    copy.classList.add("animate");
    // Antecipar somente a próxima foto, sem avançar a apresentação.
    if (memories[index + 1]) {
      const next = new Image();
      next.src = memories[index + 1].path;
    }
  }
  function start() {
    if (!memories.length) return;
    index = 0;
    playAlbumMusic();
    show("album", $("album-title"));
    render();
  }
  function next() {
    if (screen !== "album") return;
    if (index === memories.length - 1) {
      show("ending", $("ending").querySelector("h2"));
    } else {
      index++;
      render();
      if (window.innerWidth <= 650) window.scrollTo({top: 0, behavior: "instant"});
    }
  }
  function previous() {
    if (screen === "album" && index > 0) {
      index--;
      render();
      if (window.innerWidth <= 650) window.scrollTo({top: 0, behavior: "instant"});
    }
  }
  $("start").addEventListener("click", start);
  $("next").addEventListener("click", next);
  $("prev").addEventListener("click", previous);
  $("back-last").addEventListener("click", () => { show("album", $("album-title")); render(); });
  $("finish").addEventListener("click", () => {
    if (screen !== "ending") return;
    revealChristmas();
    show("surprise", $("surprise").querySelector("h2"));
  });
  $("restart").addEventListener("click", start);
  $("home").addEventListener("click", event => {
    event.preventDefault();
    music.pause();
    show("welcome", $("start"));
  });
  document.addEventListener("keydown", event => {
    if (screen !== "album" || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowRight") { event.preventDefault(); next(); }
    if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
  });
  const chosen = [0, 4, 8, 16, 9, 21, 28, 33];
  chosen.forEach((n, i) => {
    const item = memories[n] || memories[i];
    if (!item) return;
    const image = document.createElement("img");
    image.src = item.path;
    image.alt = "";
    image.decoding = "async";
    $("collage").append(image);
  });

  // Uma faixa por entrada na página. A navegação do álbum não altera a seleção.
  const music = $("music");
  const tracks = albumConfig.musicTracks || [];
  const storageKey = "nic-douglas-next-track-v1";
  music.volume = .25;
  function selectNextTrack() {
    if (!tracks.length) return;
    let trackIndex = 0;
    try {
      const saved = Number(localStorage.getItem(storageKey) || 0);
      trackIndex = Number.isInteger(saved) && saved >= 0 ? saved % tracks.length : 0;
      localStorage.setItem(storageKey, String((trackIndex + 1) % tracks.length));
    } catch {
      // Sem armazenamento disponível, a primeira faixa será usada.
    }
    music.src = tracks[trackIndex];
    $("sound").hidden = false;
  }
  selectNextTrack();
  // Ao retornar pelo histórico com a página preservada, contar uma nova entrada.
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    const wasPlaying = !music.paused;
    music.pause();
    selectNextTrack();
    if (wasPlaying && screen !== "welcome") playAlbumMusic();
  });
  function updateSound() {
    $("sound").setAttribute("aria-pressed", String(!music.paused));
    $("sound-label").textContent = music.paused ? "Ligar música" : "Desligar música";
    $("sound").setAttribute("aria-label", $("sound-label").textContent);
  }
  async function playAlbumMusic() {
    if (!tracks.length) return;
    try { await music.play(); } catch {
      // Alguns navegadores exigem um clique direto no controle de áudio.
      updateSound();
    }
  }
  $("sound").addEventListener("click", () => {
    if (music.paused) playAlbumMusic();
    else music.pause();
  });
  music.addEventListener("play", updateSound);
  music.addEventListener("pause", updateSound);
  music.addEventListener("error", () => {
    $("sound-label").textContent = "Áudio indisponível";
    $("sound").setAttribute("aria-label", "Áudio indisponível");
  });
  updateSound();
})();


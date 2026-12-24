/* A decoração só é criada quando o encerramento é acionado. */
function revealChristmas() {
  const snow = document.getElementById("snow");
  snow.replaceChildren();
  for (let i = 0; i < 42; i++) {
    const flake = document.createElement("i");
    flake.textContent = i % 4 === 0 ? "✦" : "•";
    flake.style.left = ((i * 37) % 100) + "%";
    flake.style.fontSize = (8 + (i % 5) * 3) + "px";
    flake.style.animationDuration = (6 + (i % 7)) + "s";
    flake.style.animationDelay = (-i * .7) + "s";
    snow.append(flake);
  }
}

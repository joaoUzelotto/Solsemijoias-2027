// Sol Semijoias: comportamentos da página.

// Cabeçalho: ganha fundo ao rolar e se esconde ao descer a página.
(function () {
  var header = document.querySelector("header");
  if (!header) return;
  var last = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("bg-petrol", y > 40);
    if (Math.abs(y - last) < 6) return;
    header.classList.toggle("-translate-y-full", y > last && y > 120);
    last = y;
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

// Botão "Quero uma peça": abre e fecha os links de WhatsApp e Instagram.
(function () {
  var button = document.querySelector('button[aria-controls="canais"]');
  var panel = document.getElementById("canais");
  if (!button || !panel) return;
  var icon = button.querySelector("svg");
  var OPEN = ["grid-rows-[1fr]", "opacity-100", "sm:translate-x-0"];
  var CLOSED = ["grid-rows-[0fr]", "opacity-0", "sm:-translate-x-6"];
  function set(open) {
    button.setAttribute("aria-expanded", String(open));
    panel.inert = !open;
    OPEN.forEach(function (c) { panel.classList.toggle(c, open); });
    CLOSED.forEach(function (c) { panel.classList.toggle(c, !open); });
    if (icon) icon.classList.toggle("rotate-[135deg]", open);
  }
  button.addEventListener("click", function () {
    set(button.getAttribute("aria-expanded") !== "true");
  });
  button.parentElement.addEventListener("keydown", function (event) {
    if (event.key === "Escape") set(false);
  });
})();

// Vídeo do topo: respeita quem prefere menos movimento.
(function () {
  var video = document.querySelector("video");
  if (!video) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.pause();
    return;
  }
  var playing = video.play();
  if (playing && playing.catch) playing.catch(function () {});
})();

// Links "voltar ao início": sobem a página sem mudar o endereço.
document.querySelectorAll('a[href="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0 });
  });
});

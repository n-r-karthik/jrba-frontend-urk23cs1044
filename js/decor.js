// decor.js - decorative cursor trail and floating background leaves (visual only)
// AI-assisted (Claude), checked by me
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  // Floating leaves in the page background
  const layer = document.createElement("div");
  layer.className = "bg-leaves";
  layer.setAttribute("aria-hidden", "true");
  const leafShapes = ["🍃", "🌿", "🌾", "🍂"];
  for (let i = 0; i < 12; i++) {
    const leaf = document.createElement("span");
    leaf.className = "bg-leaf";
    leaf.textContent = leafShapes[i % leafShapes.length];
    leaf.style.left = (i * 8.3 + Math.random() * 5) + "%";
    leaf.style.fontSize = (18 + Math.random() * 18) + "px";
    leaf.style.animationDuration = (18 + Math.random() * 14) + "s";
    leaf.style.animationDelay = (-Math.random() * 30) + "s";
    layer.append(leaf);
  }
  document.body.prepend(layer);

  // Cursor trail: only for mouse users who have not asked for reduced motion
  if (reduceMotion || !finePointer) {
    return;
  }
  const trailShapes = ["🌿", "✦", "•", "🌾"];
  let last = 0;
  document.addEventListener("mousemove", event => {
    const now = Date.now();
    if (now - last < 45) {
      return;
    }
    last = now;
    const dot = document.createElement("span");
    dot.className = "cursor-trail";
    dot.setAttribute("aria-hidden", "true");
    dot.textContent = trailShapes[Math.floor(Math.random() * trailShapes.length)];
    dot.style.left = event.clientX + "px";
    dot.style.top = event.clientY + "px";
    dot.style.setProperty("--drift", (Math.random() * 40 - 20) + "px");
    document.body.append(dot);
    dot.addEventListener("animationend", () => dot.remove());
  });
})();

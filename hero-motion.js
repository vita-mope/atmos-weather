const hero = document.getElementById("home-hero");
const host = document.getElementById("hero-glass-canvas");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let dispose;
let failed = false;

async function update() {
  if (reducedMotion.matches) {
    dispose?.();
    dispose = undefined;
    return;
  }
  if (failed || dispose || !navigator.gpu) return;
  try {
    const { mount } = await import("./hero-shards.bundle.js?v=1");
    if (reducedMotion.matches || dispose || failed) return;
    dispose = mount(host, hero, () => {
      failed = true;
      dispose?.();
      dispose = undefined;
    });
  } catch {
    failed = true;
  }
}

reducedMotion.addEventListener("change", update);
update();

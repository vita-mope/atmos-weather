const allowed = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
let dispose;

async function update() {
  if (!allowed.matches) {
    dispose?.();
    dispose = undefined;
    return;
  }
  if (dispose) return;
  try {
    const { mount } = await import("./target-cursor.bundle.js?v=1");
    if (allowed.matches && !dispose) dispose = mount();
  } catch {
    // Browsing uses the native cursor when the enhancement is unavailable.
  }
}

allowed.addEventListener("change", update);
update();

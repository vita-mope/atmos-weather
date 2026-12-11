import { createRoot } from "react-dom/client";
import AeroShards from "./AeroShards.jsx";

export function mount(host, hero, onError) {
  const root = createRoot(host);
  const compact = matchMedia("(max-width: 670px)");
  const render = () => {
    const colors = getComputedStyle(hero);
    root.render(
      <AeroShards
        shardColor={colors.getPropertyValue("--glass-color").trim()}
        accentColor={colors.getPropertyValue("--glass-accent").trim()}
        placement="full"
        material="glass"
        count={compact.matches ? 115 : 290}
        shardSize={compact.matches ? 0.98 : 1.35}
        speed={0.38}
        glow={0.15}
        depthOfField={0.3}
        grain={0}
        vignette={0.1}
        dpr={compact.matches ? 0.75 : 1}
        markers="none"
        intro={false}
        mouseInteraction={false}
        pulseOnClick={false}
        holdToGather={false}
        onReady={() => { host.dataset.ready = ""; }}
        onError={onError}
      />
    );
  };
  const observer = new MutationObserver(render);
  observer.observe(hero, { attributes: true, attributeFilter: ["data-weather", "data-daylight"] });
  compact.addEventListener("change", render);
  render();

  return () => {
    observer.disconnect();
    compact.removeEventListener("change", render);
    root.unmount();
    delete host.dataset.ready;
  };
}

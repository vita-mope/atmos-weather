import { createRoot } from "react-dom/client";
import TargetCursor from "./TargetCursor.jsx";

const targetSelector = [
  ".sitehead nav a",
  ".hero-button",
  ".hero-scenarios summary",
  ".hero-scenarios a",
  "#search .primary",
  "#manual-open",
  ".city-links button",
  ".matches button",
  ".chart-controls button",
  ".first-advice a",
  ".method summary"
].join(", ");

export function mount() {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  root.render(
    <TargetCursor
      targetOnly
      targetSelector={targetSelector}
      cursorColor="var(--accent)"
      cursorColorOnTarget="var(--cyan)"
      blendMode="normal"
      cornerSize={9}
      thickness={1.5}
      padding={4}
      dotSize={0}
      hoverDuration={0.22}
      spinDuration={0}
      hideDefaultCursor={false}
      parallaxOn={false}
      showLabel={false}
    />
  );
  return () => {
    root.unmount();
    host.remove();
  };
}

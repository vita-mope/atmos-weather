"use strict";

try {
  if (localStorage.getItem("atmos-theme") === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {
  // The default dark theme is available when storage is disabled.
}

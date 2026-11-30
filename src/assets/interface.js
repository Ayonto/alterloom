const root = document.documentElement;
const toggle = document.querySelector(".theme");
const browserTint = document.querySelector('meta[name="theme-color"]');

function syncThemeControl() {
  const light = root.dataset.theme === "light";
  const action = light ? "Switch to dark theme" : "Switch to light theme";
  toggle.setAttribute("aria-label", action);
  toggle.title = action;
  browserTint.content = getComputedStyle(root)
    .getPropertyValue("--page")
    .trim();
}

syncThemeControl();
addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  try {
    root.dataset.theme = localStorage.getItem("alterloom-theme") === "light" ? "light" : "dark";
  } catch {}
  syncThemeControl();
});
toggle.hidden = false;
toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  try {
    localStorage.setItem("alterloom-theme", root.dataset.theme);
  } catch {}
  syncThemeControl();
});

const ruler = document.querySelector(".scroll-ruler");
const indicator = ruler.firstElementChild;
function updateRuler() {
  const distance = root.scrollHeight - innerHeight;
  ruler.hidden = distance <= 0;
  indicator.style.top =
    (distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) * 100 : 0) +
    "%";
}
addEventListener("scroll", updateRuler, { passive: true });
addEventListener("resize", updateRuler);
new ResizeObserver(updateRuler).observe(document.body);
updateRuler();

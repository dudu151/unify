// Site do Unify: versão na hora (a mais nova de manifest.json e android.json), menu do celular, topo e animação ao rolar.
document.documentElement.classList.add("js");
(() => {

const setAll = (sel, txt) => document.querySelectorAll(sel).forEach((el) => (el.textContent = txt));
const clean = (v) => String(v || "").replace(/[^0-9.]/g, "") || "?";
const get = (f) => fetch(f + "?t=" + Date.now(), { cache: "no-store" }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
// Uma versão só para Windows e Android: a mais nova das duas.
const newer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };
Promise.allSettled([get("manifest.json"), get("android.json")]).then((r) => {
  const vs = r.filter((x) => x.status === "fulfilled").map((x) => clean(x.value?.version)).filter((v) => v !== "?");
  setAll("[data-v]", vs.length ? vs.reduce((a, b) => (newer(b, a) ? b : a)) : "mais nova");
});

setAll("[data-year]", String(new Date().getFullYear()));

// Guarda-roupa: duplica a fila para ela girar sem emenda
document.querySelectorAll(".closet-row").forEach((row) => {
  [...row.children].forEach((c) => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); row.appendChild(k); });
  row.classList.add("loop");
});

// Menu do celular
const nav = document.querySelector(".nav"), btn = document.querySelector(".menu-btn");
if (nav && btn) {
  const set = (open) => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

// Topo com borda depois de rolar
const bar = document.querySelector(".top");
const onScroll = () => bar?.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Link do menu aceso na seção visível
const links = [...document.querySelectorAll('.nav a[href^="#"]')];
const secs = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  if (secs.length) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => io.observe(s));
  }
  // Aparece ao rolar
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));
} else document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
})();

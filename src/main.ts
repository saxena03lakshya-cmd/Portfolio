import "@fontsource/saira-condensed/800.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource-variable/inter";
import "./style.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createFilm } from "./film";
import { mountDemos } from "./demos";

gsap.registerPlugin(ScrollTrigger);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const root = document.documentElement;
if (reduced) root.classList.add("calm");

/* ---------- smooth scroll ---------- */
let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const film = $(".film");
const goTo = (y: number, instant = false) => { if (lenis) lenis.scrollTo(y, instant ? { immediate: true, force: true } : { duration: 1.2 }); else scrollTo(0, y); };
const filmEnd = () => film.offsetTop + film.offsetHeight - innerHeight;
$(".skip").addEventListener("click", () => goTo(filmEnd(), true));
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  const id = a.getAttribute("href")!;
  goTo(id === "#top" ? 0 : $(id).getBoundingClientRect().top + scrollY + (id === "#work" && !reduced ? innerHeight * 2.1 : 0), true);
}));
ScrollTrigger.create({ trigger: film, start: "bottom 40%", end: "max", onToggle: (s) => root.classList.toggle("past-film", s.isActive) });

/* ---------- the film ---------- */
(async () => {
  const hero = $(".hero");
  if (reduced) { hero.classList.add("no-gl", "is-ready"); return; }
  try {
    const f = await createFilm(hero, film);
    hero.classList.add("is-ready");
    if (import.meta.env.DEV) (window as any).__film = f;
  } catch (err) {
    console.error("3D intro unavailable, showing the still hero", err);
    root.classList.add("calm"); hero.classList.add("no-gl", "is-ready"); ScrollTrigger.refresh();
  }
})();

/* ---------- headings: letters swing open on their left edge, like the title ---------- */
$$("[data-swing]").forEach((el) => {
  const s = el.textContent!;
  el.setAttribute("aria-label", s);
  el.innerHTML = s.split(" ").map((w) => `<span class="w" aria-hidden="true">${[...w].map((c) => `<span class="ch">${c}</span>`).join("")}</span>`).join(" ");
  if (reduced) return;
  gsap.fromTo($$(".ch", el), { rotationY: 92, opacity: 0.2 }, {
    rotationY: 0, opacity: 1, stagger: 0.08, ease: "power3.out",
    scrollTrigger: { trigger: el, start: el.matches(".work__title") ? "top 70%" : "top 92%", end: el.matches(".work__title") ? "top 12%" : "top 52%", scrub: 0.6 },
  });
});

/* ---------- about: words tip up one after another ---------- */
{
  const p = $(".about__text");
  const wrap = (n: Node) => {
    if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent!.split(/(\s+)/).forEach((w) => { if (!w.trim()) f.append(w); else { const s = document.createElement("span"); s.className = "tip"; s.textContent = w; f.append(s); } }); n.parentNode!.replaceChild(f, n); }
    else [...n.childNodes].forEach(wrap);
  };
  [...p.childNodes].forEach(wrap);
  if (!reduced) gsap.fromTo($$(".tip", p), { rotationX: -88, opacity: 0.08, y: 24 }, { rotationX: 0, opacity: 1, y: 0, stagger: 0.12, ease: "power2.out", scrollTrigger: { trigger: ".about", start: "top 65%", end: "center 46%", scrub: 0.6 } });
}

/* ---------- projects: a corridor you fly through; each panel leaves its wall, faces you, and passes ---------- */
mountDemos();
{
  const work = $(".work"), view = $(".work__view"), panels = $$(".panel"), dots = $$(".work__dots i"), title = $(".work__title");
  const n = panels.length;
  if (!reduced) {
    work.style.height = `${(n * 1.45 + 2.1) * 100}vh`;
    const LEAD = 1.45;                                   // title travel before the first panel
    const place = (P: number) => {
      const W = view.clientWidth, narrow = W < 900;
      panels.forEach((el, i) => {
        const side = i % 2 ? 1 : -1, d = P - LEAD - i;        // <0 ahead of you, 0 in front of you, >0 passing
        const HOLD = 0.27;
        let x = 0, z = 0, ry = 0, o = 1;
        if (d < -HOLD) {
          const k = clamp((-d - HOLD) / (1.55 - HOLD)), e = 1 - Math.pow(1 - k, 2);
          x = side * W * (narrow ? 0.5 : 0.62) * Math.min(1, e * 1.25); z = -3400 * k * k - 900 * k; ry = -side * 78 * Math.min(1, e * 1.5);
          o = 1 - clamp((k - 0.72) / 0.28);
        } else if (d > HOLD) {
          const k = clamp((d - HOLD) / 0.5);
          x = -side * W * 1.05 * k * k; z = 760 * k; ry = side * 62 * k; o = 1 - clamp((k - 0.72) / 0.28);
        } else { z = d * 110; ry = side * d * -9; }
        el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,0,${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg)`;
        el.style.opacity = o.toFixed(3);
        el.style.visibility = o < 0.01 ? "hidden" : "visible";
        el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
        const active = Math.abs(d) < 0.5;
        el.inert = !active; el.classList.toggle("is-active", active); dots[i].classList.toggle("on", active);
      });
      const k = clamp(P / 0.8);
      title.style.transform = `translate(-50%,-50%) translate3d(0,${-k * 20}vh,${k * k * 900}px)`; title.style.opacity = String(1 - clamp((P - 0.4) / 0.35));
      view.style.setProperty("--run", `${((P * 900) % 260).toFixed(1)}px`);
    };
    const s = { p: 0 };
    gsap.to(s, { p: n - 1 + LEAD + 0.28, ease: "none", onUpdate: () => place(s.p), scrollTrigger: { trigger: work, start: "top top", end: "bottom bottom", scrub: 0.7, onRefresh: () => place(s.p) } });
    place(0);
  }
}

/* ---------- the rest of the page keeps the same hinge language ---------- */
if (!reduced) {
  const narrow = innerWidth < 900;
  $$(".flip").forEach((el, i) => gsap.fromTo(el, { rotationY: i % 2 ? -75 : 75, z: -500, x: i % 2 ? 120 : -120, opacity: 0 }, { rotationY: 0, z: 0, x: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: narrow ? el : ".flips", start: narrow ? "top 98%" : `top ${95 - i * 5}%`, end: narrow ? "top 62%" : `top ${50 - i * 5}%`, scrub: 0.7 } }));
  $$(".door").forEach((el) => gsap.fromTo(el, { rotationY: 84, opacity: 0.1 }, { rotationY: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 96%", end: "top 58%", scrub: 0.7 } }));
  $$(".plank").forEach((el, i) => gsap.fromTo(el, { rotationX: -82, z: -240, opacity: 0.1 }, { rotationX: 0, z: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: `top ${98 - (narrow ? 0 : (i % 3) * 4)}%`, end: `top ${66 - (narrow ? 0 : (i % 3) * 4)}%`, scrub: 0.7 } }));
  gsap.fromTo(".gh", { rotationX: 70, rotationZ: -34, scale: 0.85, y: 120 }, { rotationX: 46, rotationZ: -14, scale: 1, y: -40, ease: "none", scrollTrigger: { trigger: ".git", start: "top bottom", end: "bottom top", scrub: 0.7 } });
  // cards lean towards the pointer
  if (matchMedia("(hover:hover)").matches) $$(".flip").forEach((el) => {
    el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect(); el.style.setProperty("--gx", `${((e.clientX - b.left) / b.width) * 100}%`); el.style.setProperty("--gy", `${((e.clientY - b.top) / b.height) * 100}%`); });
  });
}

/* ---------- GitHub: real public activity as a 3D field ---------- */
(async () => {
  const grid = $("[data-gh]"), total = $("[data-gh-total]"), cap = $("[data-gh-cap]");
  const draw = (lv: number[]) => { grid.innerHTML = lv.map((l) => `<i data-l="${l}"></i>`).join(""); };
  try {
    const r = await fetch("https://github-contributions-api.jogruber.de/v4/saxena03lakshya-cmd?y=last");
    if (!r.ok) throw 0;
    const j = await r.json(); const days: { level: number; count: number }[] = j.contributions;
    draw(days.slice(-154).map((d) => d.level));
    total.textContent = `${days.reduce((a, d) => a + d.count, 0).toLocaleString("en-US")} contributions`;
  } catch { grid.remove(); total.textContent = "Public code,"; cap.textContent = "open to read."; }
  ScrollTrigger.refresh();
})();

/* ---------- contact ---------- */
const mail = $<HTMLButtonElement>("[data-copy]");
mail.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(mail.dataset.copy!); } catch { location.href = `mailto:${mail.dataset.copy}`; return; }
  mail.classList.add("copied"); setTimeout(() => mail.classList.remove("copied"), 1800);
});
addEventListener("load", () => ScrollTrigger.refresh());
document.fonts.ready.then(() => ScrollTrigger.refresh());

/** Small live diagrams for each project card. Each runs only while visible. */
type Demo = { start: () => void; stop: () => void };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function visibilityRunner(el: HTMLElement, demo: Demo) {
  let on = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; demo.start(); }
    else if (!e.isIntersecting && on) { on = false; demo.stop(); }
  }, { threshold: 0.25 }).observe(el);
}

/* ---------- FRIDAY: voice reactor ---------- */
function friday(el: HTMLElement): Demo {
  el.innerHTML = `
    <span class="demo-tag">How it works — wake → listen → think → speak</span>
    <canvas class="demo-canvas"></canvas>
    <div class="friday-bot"></div>
    <div class="friday-say"><small>YOU</small><span data-say></span></div>
    <div class="friday-stages"><span>WAKE</span><span>WHISPER</span><span>OLLAMA</span><span>KOKORO</span></div>`;
  const canvas = el.querySelector("canvas")!;
  const ctx = canvas.getContext("2d")!;
  const say = el.querySelector<HTMLElement>("[data-say]")!;
  const who = el.querySelector<HTMLElement>(".friday-say small")!;
  const stages = [...el.querySelectorAll<HTMLElement>(".friday-stages span")];
  const dpr = Math.min(devicePixelRatio, 2);
  const lines: [string, string][] = [
    ["“Friday, play some music.”", "Playing Apple Music."],
    ["“Friday, what's the weather?”", "Clear skies, twenty-four degrees."],
    ["“Friday, set an alarm for seven.”", "Alarm set for 7:00 AM."],
    ["“Friday, open Safari.”", "Opening Safari."],
  ];
  // once the hologram has loaded it takes over from the plain reactor and acts out each stage
  let bot: any = null;
  document.addEventListener("agent-ready", () => { bot = document.createElement("cockpit-agent"); el.querySelector(".friday-bot")!.append(bot); el.classList.add("has-bot"); }, { once: true });
  const act = (state: string, task: string) => bot?.set?.(state, task.replace(/[“”]/g, "").slice(0, 34));
  let raf = 0, alive = false, level = 0, target = 0, stage = -1;

  const draw = (time: number) => {
    raf = requestAnimationFrame(draw);
    const t = time / 1000;
    const r = canvas.getBoundingClientRect();
    if (canvas.width !== Math.round(r.width * dpr)) { canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr); }
    const W = r.width, H = r.height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    level += (target * (0.55 + 0.45 * Math.abs(Math.sin(t * 13) * Math.sin(t * 7.3))) - level) * 0.25;
    const cx = W / 2, cy = H * 0.58, R = Math.min(W, H) * 0.2;
    // rotating tick rings
    for (let ring = 0; ring < 3; ring++) {
      const rr = R * (1.25 + ring * 0.32);
      const n = 60 + ring * 24;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * (ring % 2 ? -0.15 : 0.22) * (1 + level));
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const len = (ring === 0 ? 6 : 3) + (ring === 0 ? level * 22 * Math.abs(Math.sin(i * 1.7 + t * 6)) : 0);
        ctx.strokeStyle = ring === 0 && level > 0.05 ? `rgba(70,104,255,${0.5 + level * 0.5})` : "rgba(237,237,237,0.25)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        ctx.lineTo(Math.cos(a) * (rr + len), Math.sin(a) * (rr + len));
        ctx.stroke();
      }
      ctx.restore();
    }
    // core
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, `rgba(255,255,255,${0.85 + level * 0.15})`);
    g.addColorStop(0.35, `rgba(150,180,255,${0.35 + level * 0.4})`);
    g.addColorStop(1, "rgba(70,104,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R * (0.75 + level * 0.35), 0, Math.PI * 2);
    ctx.fill();
  };

  const setStage = (s: number) => { stage = s; stages.forEach((el, i) => el.classList.toggle("on", i === s)); };
  const type = async (txt: string) => { say.textContent = ""; for (const ch of txt) { if (!alive) return; say.textContent += ch; await wait(28); } };

  const script = async () => {
    let k = 0;
    while (alive) {
      const [q, a] = lines[k++ % lines.length];
      who.textContent = "YOU"; setStage(0); target = 0.15; say.textContent = ""; act("standby", "waiting for her name");
      await wait(700);
      setStage(1); target = 0.6; act("working", q); await type(q); await wait(500);
      setStage(2); target = 0.1; act("thinking", "local model"); await wait(900);
      who.textContent = "FRIDAY"; setStage(3); target = 1; act(k % 4 === 0 ? "done" : "working", a); await type(a); await wait(1400);
      target = 0; await wait(600);
    }
  };
  return {
    start() { alive = true; raf = requestAnimationFrame(draw); script(); },
    stop() { alive = false; cancelAnimationFrame(raf); setStage(-1); void stage; },
  };
}

/* ---------- WardGuard: live redaction ---------- */
function ward(el: HTMLElement): Demo {
  const note = `Pt. <span class="pii" data-r="PSN-4K7Q2D">Ramesh Kumar</span>, Aadhaar <span class="pii" data-r="[AADHAAR]">4821 7730 1192</span>, ph <span class="pii" data-r="[PHONE]">98105 22614</span>. Admitted <span class="pii" data-r="[DATE+Δ]">12/03/2026</span> with chest pain. BP <span class="keep">140/90</span>, HbA1c <span class="keep">7.8%</span>. Rx <span class="keep">Metformin 500 mg 1-0-1</span>. Beti <span class="pii" data-r="[RELATIVE]">Sunita</span> ne bataya ki ghar <span class="pii" data-r="[VILLAGE→TEHSIL]">Rampur, Bareilly</span> mein hai. UHID <span class="pii" data-r="[UHID]">BRL-0049217</span>.`;
  el.innerHTML = `
    <span class="demo-tag">Sample note · synthetic data</span>
    <div class="ward">
      <div class="ward__note"><p>${note}</p></div>
      <div class="ward__legend"><span><i style="background:#3d5cff"></i>Scanning</span><span><i style="background:#e9eefc"></i>Removed</span><span><i style="background:#7d8"></i>Kept — clinical value</span></div>
    </div>`;
  const items = [...el.querySelectorAll<HTMLElement>(".pii")];
  items.forEach((s) => (s.dataset.o = s.textContent!));
  let alive = false;
  const scramble = async (s: HTMLElement, to: string) => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%";
    for (let f = 0; f <= 10; f++) {
      if (!alive) return;
      s.textContent = to.split("").map((c, i) => (i < (to.length * f) / 10 ? c : chars[(Math.random() * chars.length) | 0])).join("");
      await wait(35);
    }
  };
  const run = async () => {
    while (alive) {
      items.forEach((s) => { s.className = "pii"; s.textContent = s.dataset.o!; });
      await wait(1200);
      for (const s of items) {
        if (!alive) return;
        s.classList.add("scan"); await wait(380);
        s.classList.remove("scan"); s.classList.add("done");
        await scramble(s, s.dataset.r!);
        await wait(120);
      }
      await wait(3200);
    }
  };
  return { start() { alive = true; run(); }, stop() { alive = false; } };
}

/* ---------- Tutor: binary search trace (from the project's README) ---------- */
function tutor(el: HTMLElement): Demo {
  const arr = [3, 8, 12, 17, 23, 31, 38, 42, 56];
  el.innerHTML = `
    <span class="demo-tag">Find 31 — the tutor never says where</span>
    <div class="tutor">
      <div class="keys">${arr.map((v, i) => `<div class="key" data-i="${i}"><small>${i}</small>${v}</div>`).join("")}</div>
      <div class="ptrs">${arr.map(() => "<span></span>").join("")}</div>
      <div class="chat"></div>
    </div>`;
  const keys = [...el.querySelectorAll<HTMLElement>(".key")];
  const ptrs = [...el.querySelectorAll<HTMLElement>(".ptrs span")];
  const chat = el.querySelector<HTMLElement>(".chat")!;
  let alive = false;
  const steps = [
    { lo: 0, hi: 8, mid: 4, ai: "Turn 1 — Which element would you check first, and why?", me: "The middle one. 23." },
    { lo: 5, hi: 8, mid: 6, ai: "23 is less than 31. Which half can you throw away?", me: "The left half. Now 38?" },
    { lo: 5, hi: 5, mid: 5, ai: "Hint 2 of 2 — 38 is too big. What's left between low and high?", me: "Only index 5. It's 31!" },
  ];
  const bubble = (cls: string, who: string, txt: string) => {
    const b = document.createElement("div");
    b.className = `bubble ${cls}`;
    b.innerHTML = `<small>${who}</small>${txt}`;
    chat.appendChild(b);
    while (chat.children.length > 2) chat.firstElementChild!.remove();
  };
  const paint = (lo: number, hi: number, mid: number, found = false) => {
    keys.forEach((k, i) => {
      k.className = "key" + (i < lo || i > hi ? " out" : "") + (i === mid ? (found ? " hit" : " mid") : "");
    });
    ptrs.forEach((p, i) => { p.textContent = [i === lo ? "LO" : "", i === mid ? "MID" : "", i === hi ? "HI" : ""].filter(Boolean).join("·"); });
  };
  const run = async () => {
    while (alive) {
      chat.innerHTML = "";
      paint(0, 8, -1);
      await wait(900);
      for (let s = 0; s < steps.length; s++) {
        if (!alive) return;
        const st = steps[s];
        bubble("ai", "TUTOR", st.ai); await wait(1500);
        bubble("me", "LEARNER", st.me);
        paint(st.lo, st.hi, st.mid, s === steps.length - 1); await wait(1700);
      }
      bubble("ai", "TUTOR", "Index 5. Three checks: 4, 6, 5. You found it yourself."); await wait(3200);
    }
  };
  return { start() { alive = true; run(); }, stop() { alive = false; } };
}

/* ---------- Eclipse: offline completions ---------- */
function ide(el: HTMLElement): Demo {
  el.innerHTML = `
    <span class="demo-tag">Eclipse · local model · no network</span>
    <div class="ide">
      <div class="ide__tabs"><span>InvoiceService.java</span><span>Patient.java</span><span>pom.xml</span></div>
      <div class="ide__code"></div>
      <div class="ide__status"><span>MODEL · LOCAL</span><span>WI-FI · <b>OFF</b></span><span data-st>IDLE</span></div>
    </div>`;
  const code = el.querySelector<HTMLElement>(".ide__code")!;
  const st = el.querySelector<HTMLElement>("[data-st]")!;
  let alive = false;
  const head = `<span class="k">public class</span> InvoiceService {\n\n  <span class="c">// total with GST, rounded to paise</span>\n  <span class="k">public double</span> total(List&lt;Item&gt; items) {\n    `;
  const typed = "double sum = ";
  const ghost = `items.stream()\n        .mapToDouble(i -> i.price() * i.qty())\n        .sum();\n    <span class="k">return</span> Math.round(sum * 1.18 * 100) / 100.0;\n  }\n}`;
  const run = async () => {
    while (alive) {
      code.innerHTML = head + '<span class="caret"></span>';
      st.textContent = "IDLE"; await wait(900);
      let t = "";
      for (const ch of typed) { if (!alive) return; t += ch; code.innerHTML = head + t + '<span class="caret"></span>'; await wait(70); }
      st.textContent = "THINKING…"; await wait(1100);
      code.innerHTML = head + t + '<span class="caret"></span><span class="ghost">' + ghost.replace(/<[^>]+>/g, "") + "</span>";
      st.textContent = "SUGGESTION · TAB TO ACCEPT"; await wait(1800);
      code.innerHTML = head + t + ghost + '<span class="caret"></span>';
      st.textContent = "ACCEPTED"; await wait(3000);
    }
  };
  return { start() { alive = true; run(); }, stop() { alive = false; } };
}

/* ---------- APEX: migration redirect map ---------- */
function apex(el: HTMLElement): Demo {
  const rows = [
    ["/shop/kurta-sets", "/collections/kurta-sets"],
    ["/product?id=2241", "/products/linen-shirt-ivory"],
    ["/blog/care-guide", "/pages/care-guide"],
    ["/sale-2025", "/collections/sale"],
    ["/about-us.html", "/pages/our-story"],
    ["/contact.php", "/pages/contact"],
  ];
  el.innerHTML = `
    <span class="demo-tag">Site migration · old links → new store</span>
    <div class="apex">
      ${rows.map(([a, b]) => `<div class="apex__row"><span class="code">301</span><span>${a}</span><span class="arrow">→</span><span>${b}</span><span class="ok">200 ✓</span></div>`).join("")}
      <div class="apex__dns">
        <div>A &nbsp;&nbsp;&nbsp;&nbsp;@ &nbsp;&nbsp;→ <b>23.227.38.65</b> &nbsp;SHOPIFY</div>
        <div>CNAME www → <b>shops.myshopify.com</b></div>
        <div data-dns>PROPAGATING…</div>
      </div>
    </div>`;
  const r = [...el.querySelectorAll<HTMLElement>(".apex__row")];
  const dns = el.querySelector<HTMLElement>("[data-dns]")!;
  let alive = false;
  const run = async () => {
    while (alive) {
      r.forEach((x) => x.classList.remove("on"));
      dns.textContent = "PROPAGATING…";
      await wait(700);
      for (const x of r) { if (!alive) return; x.classList.add("on"); await wait(520); }
      dns.innerHTML = "<b>LIVE</b> — EVERY OLD LINK LANDS SOMEWHERE";
      await wait(3200);
    }
  };
  return { start() { alive = true; run(); }, stop() { alive = false; } };
}

const REGISTRY: Record<string, (el: HTMLElement) => Demo> = { friday, ward, tutor, ide, apex };

export function mountDemos() {
  document.querySelectorAll<HTMLElement>("[data-demo]").forEach((el) => {
    const make = REGISTRY[el.dataset.demo!];
    if (make) visibilityRunner(el, make(el));
  });
}

/* Pictures that hang on the corridor walls, drawn at load time. Edit text here. */
const W = 1280, H = 512;
const BLUE = "#2340ff", INK = "#070b1a", AMBER = "#ffb648", PALE = "#e9eefc";
const FACE = '"Saira Condensed"';
type G = CanvasRenderingContext2D;

const make = (draw: (g: G) => void, w = W, h = H) => {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  return c;
};
const fill = (g: G, c: string) => { g.fillStyle = c; g.fillRect(0, 0, g.canvas.width, g.canvas.height); };
const text = (g: G, s: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "left") => {
  g.font = `800 ${size}px ${FACE}, sans-serif`; g.fillStyle = color; g.textAlign = align; g.textBaseline = "alphabetic"; g.fillText(s, x, y);
};
const mono = (g: G, s: string, x: number, y: number, size: number, color: string) => {
  g.font = `${size}px "IBM Plex Mono", monospace`; g.fillStyle = color; g.textAlign = "left"; g.fillText(s, x, y);
};
const person = (g: G, im: HTMLImageElement, cx: number, top: number, h: number) => {
  const w = (im.naturalWidth / im.naturalHeight) * h;
  g.drawImage(im, cx - w / 2, top, w, h);
};
const mesh = (g: G, color: string, s = 40) => {
  g.strokeStyle = color; g.lineWidth = 1.5; g.beginPath();
  for (let x = 0; x <= g.canvas.width; x += s) { g.moveTo(x, 0); g.lineTo(x, g.canvas.height); }
  for (let y = 0; y <= g.canvas.height; y += s) { g.moveTo(0, y); g.lineTo(g.canvas.width, y); }
  g.stroke();
};

export function wallArt(me: { beach: HTMLImageElement; stone: HTMLImageElement; eyes: HTMLImageElement }) {
  /* the long left wall you fly along: lettering first, portrait at the far end */
  const long = make((g) => {
    fill(g, "#1c35d8"); mesh(g, "rgba(255,255,255,.08)");
    text(g, "FULL STACK", 120, 190, 170, "#fff"); text(g, "DEVELOPER", 120, 340, 170, "#fff");
    g.fillStyle = "#f4f6ff"; g.beginPath(); g.roundRect(120, 390, 430, 100, 50); g.fill();
    g.font = '600 48px "Inter Variable", sans-serif'; g.fillStyle = INK; g.textAlign = "center"; g.fillText("Hi, I'm Lakshya", 335, 457);
    person(g, me.stone, 1290, 20, 1150);
  }, 1800, 560);

  const poster = make((g) => {
    fill(g, INK); mesh(g, "rgba(120,150,255,.12)", 32);
    text(g, "PORTFOLIO", 320, 240, 176, BLUE, "center");
    person(g, me.beach, 430, 190, 900);
    text(g, "HI, I'M", 40, 360, 50, "#fff"); text(g, "LAKSHYA", 40, 448, 92, "#fff");
    g.fillStyle = AMBER; g.fillRect(40, 480, 150, 10);
    mono(g, "FULL STACK DEVELOPER", 40, 540, 19, "#a9b9ff"); mono(g, "OFFLINE AI TOOLS", 40, 570, 19, "#a9b9ff");
    g.fillStyle = AMBER; g.fillRect(40, 612, 170, 52); mono(g, "SEE WORK", 78, 645, 20, INK);
  }, 640, 960);

  const friday = make((g) => {
    fill(g, "#0b1030");
    for (let i = 0; i < 64; i++) {
      const h = 30 + Math.abs(Math.sin(i * 0.5) * Math.sin(i * 0.13 + 1)) * 330;
      g.fillStyle = i % 3 ? "#2c48ff" : "#86a0ff"; g.fillRect(i * 20 + 4, 256 - h / 2, 12, h);
    }
    text(g, "FRIDAY", 640, 350, 290, "#fff", "center"); mono(g, "OFFLINE VOICE ASSISTANT", 470, 430, 26, "#c3cfff");
  });
  const ward = make((g) => {
    fill(g, "#0c8f78"); mesh(g, "rgba(0,0,0,.12)");
    text(g, "WARDGUARD", 60, 170, 150, "#fff");
    const rows: [string, number][] = [["PATIENT", 330], ["PHONE", 260], ["ADDRESS", 420]];
    rows.forEach(([k, w], i) => { mono(g, k, 60, 265 + i * 62, 30, "#d2fff4"); g.fillStyle = "#04231d"; g.fillRect(250, 235 + i * 62, w, 42); });
    mono(g, "DOSE     500 mg  KEPT", 60, 460, 30, "#fff");
    g.fillStyle = "#5dffd9"; g.beginPath(); g.roundRect(850, 210, 360, 120, 24); g.fill(); text(g, "0 NAMES OUT", 1030, 293, 70, "#04231d", "center");
  });
  const tutor = make((g) => {
    fill(g, AMBER); mesh(g, "rgba(120,60,0,.16)");
    text(g, "TEACH,", 60, 220, 210, INK); text(g, "DON'T TELL", 60, 430, 210, "#fff");
    [3, 8, 12, 17, 23].forEach((n, i) => { g.fillStyle = i === 2 ? BLUE : INK; g.fillRect(800 + i * 90, 60, 78, 78); text(g, String(n), 839 + i * 90, 118, 50, "#fff", "center"); });
  });
  const ide = make((g) => {
    fill(g, "#10142a");
    const L = [["public class ", "Copilot", " {"], ["  // Wi-Fi: off", "", ""], ["  String ", "complete", "(String code) {"], ["    return ", "model", ".run(code);"], ["  }", "", ""], ["}", "", ""]];
    g.font = '44px "IBM Plex Mono", monospace'; g.textAlign = "left";
    L.forEach((p, i) => { let x = 60; ["#7fa0ff", AMBER, "#eef"].forEach((c, j) => { g.fillStyle = c; g.fillText(p[j], x, 100 + i * 70); x += g.measureText(p[j]).width; }); });
  });
  const github = make((g) => {
    fill(g, "#e9eefc"); text(g, "GITHUB", 60, 290, 300, INK); mono(g, "saxena03lakshya-cmd", 70, 390, 54, BLUE);
  });
  const grid = make((g) => {
    fill(g, "#0a1038");
    const c = ["#1a2a8c", "#2340ff", "#5a78ff", "#9db3ff", "#eef2ff"]; let s = 11;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 20; x++) { s = (s * 16807) % 2147483647; g.fillStyle = c[Math.min(4, Math.floor((s / 2147483647) * 5))]; g.fillRect(x * 64 + 4, y * 64 + 4, 56, 56); }
  });
  const fileguard = make((g) => {
    fill(g, "#f4f6ff"); text(g, "FILEGUARD", 60, 180, 170, INK);
    ([["CRITICAL", "#ff4d4d", 900], ["WARNING", AMBER, 620], ["INFO", BLUE, 380]] as const).forEach(([k, c, w], i) => { g.fillStyle = c; g.fillRect(60, 230 + i * 84, w, 64); mono(g, k, 80, 274 + i * 84, 32, i === 1 ? INK : "#fff"); });
  });
  const apex = make((g) => {
    fill(g, PALE); text(g, "APEX", 60, 290, 320, INK); text(g, "FASHION LAB", 60, 440, 150, BLUE);
    mono(g, "SHOPIFY · DNS · REDIRECTS", 720, 130, 32, INK);
  });
  const faceBlue = make((g) => { fill(g, "#2a48ff"); mesh(g, "rgba(255,255,255,.1)"); person(g, me.beach, 640, -10, 1200); });
  const faceAmber = make((g) => { fill(g, AMBER); mesh(g, "rgba(120,60,0,.14)"); person(g, me.stone, 640, 0, 1500); });
  const faceGrey = make((g) => { fill(g, "#8e99b8"); text(g, "FULL", 60, 250, 250, "#fff"); text(g, "STACK", 60, 480, 250, "#fff"); person(g, me.beach, 700, 10, 1150); });
  const eyes = make((g) => { const h = (W / me.eyes.naturalWidth) * me.eyes.naturalHeight; g.drawImage(me.eyes, 0, (H - h) / 2, W, h); });

  return { long, poster, wide: [friday, ward, fileguard, tutor, github, ide, apex], small: [faceBlue, grid, eyes, faceAmber, grid], faces: [faceAmber, faceGrey, faceBlue] };
}

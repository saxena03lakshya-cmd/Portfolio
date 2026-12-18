/* The scroll film: stills -> over the shoulder -> corridor inside the name -> metal title -> walk-in -> hero.
   Every frame is a pure function of one clock. Scrolling drives that clock, forwards and backwards. */
import * as THREE from "three";
import { Font, type FontData } from "three/examples/jsm/loaders/FontLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import fontData from "./title-font.json";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wallArt } from "./walls";

/* ---------- timing (seconds) ---------- */
const PANEL = 0.74;                 // each comic panel
const T = {
  room: PANEL * 6,                  // monitor scene starts
  fly: PANEL * 6 + 0.75,            // camera goes into the screen
  rise: 8.3,                        // camera lifts out of the corridor
  title: 11.7,                      // name is fully readable
  walk: 12.7,                       // you walk in
  logo: 13.7,                       // name flies to the corner, as you pass it
  arrive: 16,                       // you stop on the right
  end: 16.9,
};
const CAP = 10;                     // letter height in world units
const DEPTH = 3;                    // how deep the letters are cut (= corridor height)

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const step = (t: number, a: number, b: number) => { const k = clamp((t - a) / (b - a)); return k * k * (3 - 2 * k); };

/** smooth value through [time, value] keys */
function track(keys: [number, number][], t: number) {
  if (t <= keys[0][0]) return keys[0][1];
  const n = keys.length - 1;
  if (t >= keys[n][0]) return keys[n][1];
  let i = 0; while (t > keys[i + 1][0]) i++;
  const sec = (j: number) => (keys[j + 1][1] - keys[j][1]) / (keys[j + 1][0] - keys[j][0]);
  const slope = (j: number) => {                // limited tangents: the camera can never overshoot a key
    if (j <= 0 || j >= n) return 0;
    const p = sec(j - 1), q = sec(j);
    return p * q <= 0 ? 0 : Math.sign(p) * Math.min(Math.abs(p + q) / 2, 3 * Math.abs(p), 3 * Math.abs(q));
  };
  const [t0, a] = keys[i], [t1, b] = keys[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
  return (2 * s3 - 3 * s2 + 1) * a + (s3 - 2 * s2 + s) * h * slope(i) + (-2 * s3 + 3 * s2) * b + (s3 - s2) * h * slope(i + 1);
}

const loadImg = (src: string) => new Promise<HTMLImageElement>((ok, no) => {
  const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src;
});

export interface Film { tl: gsap.core.Timeline; progress(): number }

export async function createFilm(root: HTMLElement, track_: HTMLElement): Promise<Film> {
  const $ = <E extends Element = HTMLElement>(s: string) => root.querySelector<E>(s)!;
  const canvas = $<HTMLCanvasElement>(".stage__gl");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const [panels, beach, stone] = await Promise.all([
    Promise.all([1, 2, 3, 4, 5, 6].map((i) => loadImg(`/intro/panel-${i}.jpg`))),
    loadImg("/intro/me-beach.webp"), loadImg("/intro/me-stone.webp"),
    document.fonts.load('800 40px "Saira Condensed"'), document.fonts.load('40px "IBM Plex Mono"'), document.fonts.load('40px "Inter Variable"'),
  ]);

  const tex = (src: TexImageSource) => {
    const x = new THREE.Texture(src as HTMLImageElement);
    x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; x.needsUpdate = true;
    return x;
  };

  /* =============== 1. comic =============== */
  const panelTex = panels.map(tex);
  const comicU = {
    uA: { value: panelTex[0] }, uB: { value: panelTex[0] }, uK: { value: 0 }, uTint: { value: 0 },
    uZa: { value: 1 }, uZb: { value: 1 }, uOa: { value: new THREE.Vector2() }, uOb: { value: new THREE.Vector2() },
    uAspect: { value: 1.78 }, uFlash: { value: 0 },
  };
  const comicScene = new THREE.Scene();
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  comicScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: comicU, depthTest: false,
    vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: /* glsl */ `
      varying vec2 v; uniform sampler2D uA,uB; uniform float uK,uTint,uZa,uZb,uAspect,uFlash; uniform vec2 uOa,uOb;
      vec3 pic(sampler2D t, vec2 p, float z, vec2 o){
        float r=uAspect/(16./9.); vec2 s=r>1.?vec2(1.,1./r):vec2(r,1.);
        return texture2D(t, clamp(p*s/z+.5+o,.002,.998)).rgb; }
      void main(){
        vec2 p=v-.5; float b=sin(3.14159*uK); vec3 c=vec3(0.); float m=smoothstep(.38,.62,uK);
        float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.2)))*43758.5);
        for(int i=0;i<16;i++){ float f=1.-(float(i)+j)/16.*.42*b;
          c+=mix(pic(uA,p*f,uZa+b*.35,uOa),pic(uB,p*f,uZb+(1.-m)*.3*b,uOb),m); }
        c/=16.;
        float l=dot(c,vec3(.3,.59,.11));
        vec3 gold=mix(vec3(.10,.22,1.),vec3(1.,.86,.62),smoothstep(.12,.7,l))*(.6+l*1.1);
        c=mix(c,gold,b*.8); c+=b*.16;
        c=mix(c,vec3(l*.06,l*.16,l*1.5+.03),uTint);
        c=mix(c,vec3(1.,.95,.86),uFlash);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  })));
  // start / end framing of every panel: zoom, x, y
  const FR: [number, number, number, number, number, number][] = [
    [3.4, 0.02, 0.1, 1.06, 0, 0], [1.35, 0.06, 0.02, 1.05, 0, 0], [1.3, 0, 0.04, 1.03, 0, 0],
    [1.4, 0, 0, 1.04, 0, 0], [1.38, 0.03, 0, 1.05, 0, 0], [1.12, 0, 0, 1.3, 0.02, 0.02],
  ];
  function drawComic(t: number) {
    const half = 0.17;
    const i = clamp(Math.floor(t / PANEL), 0, 5);
    const frame = (n: number, tt: number, z: { value: number }, o: THREE.Vector2) => {
      const f = FR[n], raw = clamp((tt - n * PANEL + half) / (PANEL + half * 2)), k = 1 - Math.pow(1 - raw, 3);
      z.value = f[0] + (f[3] - f[0]) * k; o.set(f[1] + (f[4] - f[1]) * k, f[2] + (f[5] - f[2]) * k);
    };
    const local = t - i * PANEL;
    let a = i, b = i, k = 0;
    if (local > PANEL - half && i < 5) { b = i + 1; k = (local - (PANEL - half)) / (half * 2); }
    else if (local < half && i > 0) { a = i - 1; k = 0.5 + local / (half * 2); }
    comicU.uA.value = panelTex[a]; comicU.uB.value = panelTex[b]; comicU.uK.value = k;
    frame(a, t, comicU.uZa, comicU.uOa.value); frame(b, t, comicU.uZb, comicU.uOb.value);
    comicU.uTint.value = 1 - step(t, 0.28, 0.5);
    comicU.uFlash.value = 0;
    renderer.render(comicScene, flat);
  }

  /* =============== 2. the 3D name =============== */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x04060f);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight(0xffffff, 1.25);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05;
  scene.add(sun, sun.target);

  const brushed = (() => {
    const c = document.createElement("canvas"); c.width = 512; c.height = 512;
    const g = c.getContext("2d")!; g.fillStyle = "#d2d0d1"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { const v = 110 + Math.random() * 145; g.fillStyle = `rgba(${v},${v},${v},.3)`; g.fillRect(Math.random() * 512 - 120, Math.random() * 512, 80 + Math.random() * 430, 1); }
    const x = new THREE.CanvasTexture(c); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(0.09, 0.09); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8;
    return x;
  })();
  const metal = new THREE.MeshStandardMaterial({ map: brushed, metalness: 0.45, roughness: 0.42, side: THREE.DoubleSide });
  const metalSide = new THREE.MeshStandardMaterial({ color: 0x9a9698, metalness: 0.6, roughness: 0.38, side: THREE.DoubleSide });

  const glint = { value: -999 };
  for (const m of [metal, metalSide]) m.onBeforeCompile = (s) => {
    s.uniforms.uGlint = glint;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying float vGx;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvec4 gw=modelMatrix*vec4(position,1.); vGx=gw.x+gw.y*.35;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vGx; uniform float uGlint;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat gk=(vGx-uGlint)/3.2; totalEmissiveRadiance+=vec3(1.,.97,.92)*.75*exp(-gk*gk);");
  };

  const font = new Font(fontData as unknown as FontData);
  const probe = new THREE.Box2().setFromPoints(font.generateShapes("H", 100)[0].getPoints());
  const SIZE = (100 * CAP) / (probe.max.y - probe.min.y);
  const advance = (ch: string) => { const d = (fontData as any), gl = d.glyphs[ch]; return (gl.ha * SIZE) / d.resolution; };

  const art = wallArt({ beach, stone, eyes: panels[5] });
  const wallU = { uRed: { value: 0 }, uLit: { value: 1 } };
  const wallMat = (c: HTMLCanvasElement, mirror: boolean) => new THREE.ShaderMaterial({
    uniforms: { uT: { value: tex(c) }, ...wallU, uM: { value: mirror ? 1 : 0 } },
    vertexShader: "varying vec2 v; varying float d; varying float h; void main(){ v=uv; h=position.z; vec4 p=modelViewMatrix*vec4(position,1.); d=-p.z; gl_Position=projectionMatrix*p; }",
    fragmentShader: /* glsl */ `
      varying vec2 v; varying float d; varying float h; uniform sampler2D uT; uniform float uRed,uLit,uM;
      void main(){ vec3 c=texture2D(uT,v).rgb;
        c*=mix(mix(.10,1.,smoothstep(6.6,1.,d)),1.,uLit);
        c*=mix(1.,.35,uM);
        float k=clamp(-h/${DEPTH.toFixed(1)},0.,1.);
        c=mix(c,mix(vec3(.008,.022,.34),vec3(.014,.042,.62),k),uRed);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
    side: THREE.DoubleSide,
  });
  const matCache = new Map<HTMLCanvasElement, [THREE.Material, THREE.Material]>();
  const matsFor = (c: HTMLCanvasElement) => { if (!matCache.has(c)) matCache.set(c, [wallMat(c, false), wallMat(c, true)]); return matCache.get(c)!; };

  // glowing wall at the end of the corridor that turns into a poster
  const endU = { uT: { value: tex(art.poster) }, uMix: { value: 0 }, uTime: { value: 0 }, ...wallU };
  const endMat = (mirror: boolean) => new THREE.ShaderMaterial({
    uniforms: endU, side: THREE.DoubleSide,
    vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: /* glsl */ `
      varying vec2 v; uniform sampler2D uT; uniform float uMix,uTime,uRed;
      void main(){ float s=.5+.5*sin(v.x*38.+sin(v.x*91.+uTime*3.)*1.7+uTime*2.);
        vec3 g=mix(vec3(1.,.52,.16),vec3(1.,.96,.82),.35+.65*s)*1.06;
        vec3 c=mix(g,texture2D(uT,v).rgb+g*.18*(1.-uMix),uMix);
        c=mix(c*${mirror ? "0.5" : "1.0"},vec3(.01,.03,.46),uRed);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });

  const name = new THREE.Group();       // plate + its cut-out letters
  const cavities = new THREE.Group();   // picture walls
  name.add(cavities);
  scene.add(name);

  type P = { x: number; y: number };
  const quad = (pts: P[], flip: boolean, us: number[], v0: number, v1: number, mirror: boolean) => {
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    pts.forEach((p, i) => {
      const u = flip ? 1 - us[i] : us[i];
      pos.push(p.x, p.y, 0 - (mirror ? DEPTH * 2 : 0), p.x, p.y, -DEPTH); uv.push(u, v1, u, v0);
      if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    return g;
  };
  let wi = 0, si = 0, fi = 0;
  function wallsFor(raw: THREE.Vector2[], isHole: boolean, hero: boolean) {
    let pts: P[] = raw.map((p) => ({ x: p.x, y: p.y })).filter((p, i, a) => { const q = a[(i + 1) % a.length]; return Math.hypot(p.x - q.x, p.y - q.y) > 1e-3; });
    let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p.x * q.y - q.x * p.y; });
    if (area < 0) pts = pts.reverse();          // now counter-clockwise; the cavity is on the left (outer) or right (hole)
    const n = pts.length;
    const len = (i: number) => Math.hypot(pts[(i + 1) % n].x - pts[i].x, pts[(i + 1) % n].y - pts[i].y);
    const isLong = (i: number) => len(i) > 1.1;
    let start = 0; for (let i = 0; i < n; i++) if (isLong(i)) { start = i; break; }
    const minX = Math.min(...pts.map((p) => p.x)), maxY = Math.max(...pts.map((p) => p.y));
    for (let c = 0; c < n;) {
      const i0 = (start + c) % n; let m = 1;
      if (!isLong(i0)) while (c + m < n && !isLong((start + c + m) % n)) m++;
      const run: P[] = []; for (let k = 0; k <= m; k++) run.push(pts[(i0 + k) % n]);
      const L: number[] = [0]; for (let k = 1; k <= m; k++) L.push(L[k - 1] + Math.hypot(run[k].x - run[k - 1].x, run[k].y - run[k - 1].y));
      const total = L[m];
      const vertical = Math.abs(run[0].x - run[m].x) < 0.05;
      const isEnd = hero && Math.abs(run[0].y - maxY) < 0.05 && Math.abs(run[m].y - maxY) < 0.05 && Math.min(run[0].x, run[m].x) - minX < 0.1;
      const isLeft = hero && vertical && Math.abs(run[0].x - minX) < 0.05;
      const cv = isEnd ? art.poster : isLeft ? art.long : hero && vertical ? art.faces[fi++ % art.faces.length] : total > 3 ? art.wide[wi++ % art.wide.length] : art.small[si++ % art.small.length];
      // cover-fit the picture on the wall
      const wa = total / DEPTH, ca = cv.width / cv.height;
      let du = 1, v0 = 0, v1 = 1;
      if (wa < ca) du = wa / ca; else { const dv = ca / wa; v0 = (1 - dv) * 0.6; v1 = v0 + dv; }
      const us = L.map((l) => 0.5 + (l / total - 0.5) * du);
      // seen from inside, travelling counter-clockwise runs right-to-left
      const flip = !isHole;
      for (const mirror of [false, true]) {
        const g = quad(run, flip, us, v0, v1, mirror);
        cavities.add(new THREE.Mesh(g, isEnd ? endMat(mirror) : matsFor(cv)[mirror ? 1 : 0]));
      }
      c += m;
    }
  }

  const WORD = "LAKSHYA", PAD = 1.2, GAP = 0.75;
  let pen = 0; const heroCh = 4; let corridorX = 0, stem = 2;
  const plateShapes: THREE.Shape[] = [];
  const holes: THREE.Path[] = [];
  [...WORD].forEach((ch, ci) => {
    const shapes = font.generateShapes(ch, SIZE);
    const bb = new THREE.Box2(); shapes.forEach((s) => s.getPoints().forEach((p) => bb.expandByPoint(p)));
    const dx = pen - bb.min.x;
    const move = (p: THREE.Vector2) => new THREE.Vector2(p.x + dx, p.y);
    shapes.forEach((s) => {
      const outer = s.getPoints(7).map(move);
      holes.push(new THREE.Path(outer)); wallsFor(outer, false, ci === heroCh);
      s.holes.forEach((h) => { const inner = h.getPoints(7).map(move); plateShapes.push(new THREE.Shape(inner)); wallsFor(inner, true, false); });
      if (ci === heroCh) {                      // left stem of the H is the corridor
        const x0 = Math.min(...outer.map((p) => p.x));
        stem = Math.min(...outer.map((p) => p.x - x0).filter((d) => d > 0.1));
        corridorX = x0 + stem / 2;
      }
    });
    pen += bb.max.x - bb.min.x + GAP;
  });
  const nameW = pen - GAP;
  const rect = new THREE.Shape([new THREE.Vector2(-PAD, -PAD), new THREE.Vector2(nameW + PAD, -PAD), new THREE.Vector2(nameW + PAD, CAP + PAD), new THREE.Vector2(-PAD, CAP + PAD)]);
  rect.holes = holes; plateShapes.unshift(rect);
  const plate = new THREE.Mesh(new THREE.ShapeGeometry(plateShapes, 7), metal);
  plate.castShadow = true; name.add(plate);
  {
    const b = rect.getPoints(); b.push(b[0]);
    const g = quad(b, false, b.map((_, i) => i), 0, 1, false); g.computeVertexNormals();
    const m = new THREE.Mesh(g, metalSide); m.castShadow = true; name.add(m);
  }
  const plateW = nameW + PAD * 2, plateH = CAP + PAD * 2;

  /** solid letters; each letter is its own group so it can swing on its left edge */
  function solidWord(word: string, cap: number, depth: number) {
    const g = new THREE.Group(); const letters: THREE.Group[] = []; let x = 0; const size = (SIZE * cap) / CAP;
    for (const ch of word) {
      if (ch === " ") { x += size * 0.2; continue; }
      const geo = new THREE.ExtrudeGeometry(font.generateShapes(ch, size), { depth, bevelEnabled: true, bevelSize: cap * 0.008, bevelThickness: cap * 0.012, bevelSegments: 2, curveSegments: 8 });
      geo.translate(0, 0, -depth);
      const me = new THREE.Mesh(geo, [metal, metalSide]); me.castShadow = true;
      const pivot = new THREE.Group(); pivot.position.x = x; pivot.add(me); g.add(pivot); letters.push(pivot);
      x += (advance(ch) * cap) / CAP + cap * 0.05;
    }
    return { g, letters, width: x };
  }
  const port = solidWord("PORTFOLIO", plateH * 0.93, DEPTH);
  const portX = nameW + PAD + 0.7;
  port.g.position.set(portX, -PAD + plateH * 0.035, 0);
  scene.add(port.g);
  const total = portX + port.width + PAD;
  const CX = total / 2 - PAD, CY = CAP / 2;

  const lines = ["FULL STACK", "DEVELOPER"].map((w) => { const s = solidWord(w, CAP, 1.3); scene.add(s.g); return s; });

  // backdrop: dark glossy corridor floor that turns into the red wall
  const floorU = { uRed: { value: 0 }, uX: { value: corridorX }, uStem: { value: stem } };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.ShaderMaterial({
    uniforms: floorU, transparent: true,
    vertexShader: "varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",
    fragmentShader: /* glsl */ `
      varying vec3 w; uniform float uRed,uX,uStem;
      float h(float x){ return fract(sin(x*127.1)*43758.5); }
      float n(float x){ float i=floor(x); return mix(h(i),h(i+1.),smoothstep(0.,1.,fract(x))); }
      void main(){
        float r=n(w.x*34.)*.6+n(w.x*90.)*.4; float end=smoothstep(-1.,10.,w.y);
        vec3 dark=mix(vec3(.02,.015,.02),vec3(1.,.74,.46),pow(r,2.6)*end*.8*(1.-smoothstep(uStem*.5,uStem*.62,abs(w.x-uX)))*(1.-step(10.4,w.y))*(1.-uRed));
        float vig=length((w.xy-vec2(${CX.toFixed(2)},${CY.toFixed(2)}))/vec2(95.,70.));
        vec3 red=mix(vec3(.022,.065,.94),vec3(.006,.016,.36),smoothstep(.1,1.05,vig));
        red*=.985+.03*h(floor(w.x*9.)+floor(w.y*9.)*57.);
        gl_FragColor=vec4(mix(dark,red,uRed),mix(.5,1.,uRed));
        #include <colorspace_fragment>
      }`,
  }));
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.ShadowMaterial({ opacity: 0 }));
  shade.receiveShadow = true;
  floor.position.set(CX, CY, -DEPTH); shade.position.set(CX, CY, -DEPTH + 0.03);
  scene.add(floor, shade);

  /* ---------- motion blur: streaks outwards, stronger the faster you scroll ---------- */
  const rt = new THREE.WebGLRenderTarget(2, 2, { samples: 4, type: THREE.HalfFloatType });
  const postU = { uT: { value: rt.texture }, uBlur: { value: 0 } };
  const postScene = new THREE.Scene();
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: postU, depthTest: false, depthWrite: false,
    vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",
    fragmentShader: /* glsl */ `
      varying vec2 v; uniform sampler2D uT; uniform float uBlur;
      void main(){ vec2 c=vec2(.5,.52); vec2 d=v-c; float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.2)))*43758.5);
        float s=uBlur*smoothstep(.08,.62,length(d)); vec3 o=vec3(0.);
        for(int i=0;i<12;i++) o+=texture2D(uT,c+d*(1.-s*(float(i)+j)/12.)).rgb;
        gl_FragColor=vec4(o/12.,1.);
        #include <colorspace_fragment>
      }`,
  })));
  let blur = 0;
  const eye = { x: 0, y: 0, tx: 0, ty: 0 };   // the pointer nudges the camera
  const me = $(".hero__me");

  /* ---------- camera ---------- */
  const cam = new THREE.PerspectiveCamera(40, 1, 0.02, 1200);
  const FOV = 26;
  let vw = 1, vh = 1, Zend = 100, portrait = false, unit = 1, meFrom = 0, meMid = 0;
  type K = [number, number][];
  const keys: Record<"px" | "py" | "pz" | "qx" | "qy" | "qz" | "up" | "fov", K> = { px: [], py: [], pz: [], qx: [], qy: [], qz: [], up: [], fov: [] };

  const landing = { plate: { x: 0, y: 0, s: 0.2 }, lines: [{ x: 0, y: 0, s: 1 }, { x: 0, y: 0, s: 1 }] };
  function layout() {
    vw = root.clientWidth; vh = root.clientHeight; rt.setSize(Math.round(vw * renderer.getPixelRatio()), Math.round(vh * renderer.getPixelRatio())); portrait = vw < vh;
    renderer.setSize(vw, vh, false); cam.aspect = vw / vh; comicU.uAspect.value = vw / vh;
    const visW = total / (portrait ? 0.92 : 0.86);
    Zend = visW / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * cam.aspect);
    const r = T.rise, f = T.fly, e = T.title, X = corridorX, wide = portrait ? 84 : 60, D = DEPTH;
    // inside the stem, looking along it; then up and out to the left, the plate receding to the right; then square on
    const far = portrait ? 2.1 : 1;
    keys.px = [[f, X], [r, X - 0.1], [r + 0.9, X - 1.4], [r + 1.9, X - 9 * far], [r + 2.7, X - 11 * far], [e, CX]];
    keys.py = [[f, 0.45], [r - 0.9, 4.4], [r, 5], [r + 0.9, 1.6], [r + 1.9, -1.2], [r + 2.7, 1], [e, CY]];
    keys.pz = [[f, -D * 0.56], [r - 0.9, -D * 0.52], [r, -D * 0.34], [r + 0.9, 3.6], [r + 1.9, 15 * far], [r + 2.7, 30 * far], [e, Zend]];
    keys.qx = [[f, X + 0.1], [r, X + 0.25], [r + 0.9, X + 2.4], [r + 1.9, X + 4.5], [r + 2.7, X + 13], [e, CX]];
    keys.qy = [[f, 12], [r, 14], [r + 0.9, 9.5], [r + 1.9, 5.6], [r + 2.7, 5], [e, CY]];
    keys.qz = [[f, -D * 0.54], [r, -D * 0.5], [r + 0.9, -D * 0.9], [r + 1.9, -D * 0.4], [e, 0]];
    keys.up = [[f, 0], [r, 0], [r + 0.9, 0.42], [r + 1.9, 1], [e, 1]];
    keys.fov = [[f, wide + 8], [r, wide], [r + 1.9, 44], [e, FOV]];

    // where the DOM wants the logo and the job title
    const box = root.getBoundingClientRect(), px = unit = (2 * Zend * Math.tan(THREE.MathUtils.degToRad(FOV / 2))) / vh;
    const at = (el: Element) => { const b = el.getBoundingClientRect(); return { x: CX + (b.left - box.left - vw / 2) * px, y: CY - (b.top + b.height / 2 - box.top - vh / 2) * px, w: b.width * px }; };
    const lg = at($(".hero__logo")); landing.plate.s = lg.w / plateW; landing.plate.x = lg.x + PAD * landing.plate.s; landing.plate.y = lg.y - (CAP / 2) * landing.plate.s;
    root.querySelectorAll(".hero__h1 span").forEach((el, i) => { const b = at(el), s = b.w / lines[i].width; landing.lines[i] = { x: b.x, y: b.y - (CAP / 2) * s, s }; });

    meMid = CX + (me.offsetLeft + me.offsetWidth / 2 - vw / 2) * unit; meFrom = -(me.offsetLeft + me.offsetWidth + 60);
    const reach = Math.max(visW, visW / cam.aspect) * 0.62;
    sun.position.set(CX - 34, CY + 46, 95); sun.target.position.set(CX, CY, 0);
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 260 }); sun.shadow.camera.updateProjectionMatrix();
  }

  /** how far you have walked, 0..1, and where that puts you in the 3D world */
  const walked = (t: number) => { const k = clamp((t - T.walk) / (T.arrive - T.walk)); return k < 0.75 ? k * 1.12 : 1 - Math.pow((1 - k) / 0.25, 1.75) * 0.16; };
  const meX = (t: number) => meMid + meFrom * (1 - walked(t)) * unit;
  const when = (x: number) => { let a = T.walk, b = T.arrive; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (meX(m) < x) a = m; else b = m; } return (a + b) / 2; };

  const sway = (k: number) => 1 - Math.pow(1 - k, 4);
  function draw3D(t: number) {
    const g = (k: keyof typeof keys) => track(keys[k], t);
    const u = g("up") * (Math.PI / 2), free = 1 - step(t, T.rise, T.title);
    cam.up.set(0, Math.sin(u), Math.cos(u));
    const inside = t < T.rise ? 1 : 0.35 + free * 0.65;
    cam.position.set(g("px") + eye.x * (inside * 0.28 + (1 - free) * 2.2), g("py"), g("pz") - eye.y * (free * 0.3) );
    if (free < 1) cam.position.y -= eye.y * (1 - free) * 1.6;
    cam.lookAt(g("qx"), g("qy"), g("qz"));
    cam.fov = g("fov"); cam.near = t < T.rise + 1.3 ? 0.02 : 0.6; cam.updateProjectionMatrix();

    const red = step(t, T.rise + 1.9, T.title - 0.25);
    floorU.uRed.value = red; wallU.uRed.value = step(t, T.title - 0.35, T.title + 0.4); wallU.uLit.value = step(t, T.rise, T.rise + 1);
    endU.uMix.value = step(t, 6.9, 7.5); endU.uTime.value = t;
    const sz = 1 - 0.62 * step(t, T.rise + 1.9, T.title + 0.2);
    floor.position.z = -DEPTH * sz; shade.position.z = -DEPTH * sz + 0.04;
    (shade.material as THREE.ShadowMaterial).opacity = 0.42 * red;

    // name -> logo
    const k = step(t, T.logo, T.logo + 0.85), s = 1 + (landing.plate.s - 1) * k;
    name.scale.set(s, s, sz * s);
    name.position.set(landing.plate.x * k, landing.plate.y * k, 9 * Math.sin(Math.PI * k));
    name.rotation.y = -0.5 * Math.sin(Math.PI * k);

    glint.value = t < T.title || t > T.walk + 0.4 ? -999 : -14 + (total + 34) * clamp((t - T.title) / (T.walk + 0.4 - T.title));

    // you wipe PORTFOLIO away as you pass it, and the job title swings open behind you
    const here = meX(t);
    port.g.visible = t > T.rise && t < T.end; port.g.scale.z = sz;
    port.letters.forEach((l) => {
      const x = portX + l.position.x + 2.4, q = clamp((t - T.arrive + 0.35) / 0.45);
      l.visible = (t < T.walk || x > here) && q < 1; l.rotation.y = -(Math.PI / 2) * q * q;
    });
    lines.forEach((ln, li) => {
      const to = landing.lines[li]; ln.g.visible = t > T.walk; ln.g.scale.setScalar(to.s); ln.g.position.set(to.x, to.y, 0);
      ln.letters.forEach((l, i) => {
        const at = Math.max(T.logo + 0.45 + i * 0.05, when(to.x + (l.position.x + 2) * to.s) + 0.12) + li * 0.06;
        const q = clamp((t - at) / 0.6); l.visible = q > 0; l.rotation.y = (Math.PI / 2) * (1 - sway(q));
      });
    });
    postU.uBlur.value = blur * step(t, T.fly, T.fly + 0.6) * (1 - step(t, T.title - 0.3, T.title + 0.1));
    renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null);
    renderer.render(postScene, flat);
  }

  /* =============== 3. DOM layers =============== */
  const tl = gsap.timeline({ paused: true });
  root.querySelectorAll<HTMLElement>(".cmd").forEach((p) => {
    const at = Number(p.dataset.panel) * PANEL + 0.1;
    tl.fromTo(p, { autoAlpha: 0, x: -50, rotationY: 70 }, { autoAlpha: 1, x: 0, rotationY: 0, duration: 0.2, ease: "power3.out" }, at)
      .to(p, { autoAlpha: 0, x: 60, duration: 0.14, ease: "power2.in" }, at + PANEL - 0.2);
  });
  // last still dissolves into the room, then the camera goes over the right shoulder and into the screen
  const origin = "50% 42.8%", F = T.fly;
  tl.fromTo(".room", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: "none" }, T.room - 0.22)
    .fromTo(".room__bg", { scale: 1.1, transformOrigin: origin }, { scale: 1, duration: 0.95, ease: "power1.out" }, T.room - 0.22)
    .fromTo(".room__head", { scale: 0.94, xPercent: 0, yPercent: 0, filter: "blur(0px)", transformOrigin: "50% 60%" }, { scale: 1.08, duration: 0.95, ease: "none" }, T.room - 0.22)
    .to(".room__head", { scale: 2.7, xPercent: -62, yPercent: 64, filter: "blur(14px)", duration: 0.85, ease: "power2.in" }, F - 0.02)
    .to(".room__bg", { keyframes: [{ scale: 1.25, xPercent: 3, duration: 0.5, ease: "power1.in" }, { scale: 2.7, xPercent: 0, duration: 0.75, ease: "power2.in" }] }, F)
    .fromTo(".fog0", { attr: { offset: 0 } }, { attr: { offset: 0.9 }, duration: 0.85, ease: "power1.in" }, F + 0.3)
    .fromTo(".fog1", { attr: { offset: 0.02 } }, { attr: { offset: 1 }, duration: 0.7, ease: "power1.in" }, F + 0.3)
    .fromTo(".fog0", { attr: { "stop-opacity": 1 } }, { attr: { "stop-opacity": 0 }, duration: 0.35, ease: "none" }, F + 0.25)
    .fromTo(".room__screen", { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, F + 0.9)
    .set(".room", { autoAlpha: 0 }, F + 1.26);

  tl.set(me, { autoAlpha: 1 }, T.walk)
    .fromTo(".hero__sub, .hero__btns, .hero__open", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" }, T.logo + 1.3)
    .fromTo(".cue", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25 }, 0.15)
    .to({}, { duration: 0.01 }, T.end - 0.01);

  function walk(t: number) {
    const k = walked(t), gait = Math.sin(Math.PI * clamp((t - T.walk) / (T.arrive - T.walk)));
    const turn = step(t, T.arrive - 0.75, T.arrive - 0.2);
    gsap.set(me, { x: meFrom * (1 - k), y: -Math.abs(Math.sin(k * Math.PI * 5)) * 9 * Math.min(1, gait * 3), rotation: Math.sin(k * Math.PI * 5) * 0.9 * Math.min(1, gait * 3), rotationY: 180 * (1 - turn), transformPerspective: 1400 });
  }
  function render(t: number) { if (t < T.room + 0.1) drawComic(t); else draw3D(t); if (t > T.walk - 0.1) walk(t); }

  layout();
  const bar = $(".film__bar");
  const st = ScrollTrigger.create({ trigger: track_, start: "top top", end: "bottom bottom", scrub: true });
  let shown = -1, dirty = true, raf = 0;
  window.addEventListener("pointermove", (e) => { eye.tx = e.clientX / innerWidth - 0.5; eye.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { layout(); dirty = true; }); }).observe(root);

  // upload everything before the first frame so the flight never stutters
  panelTex.forEach((x) => renderer.initTexture(x));
  matCache.forEach(([a]) => renderer.initTexture((a as THREE.ShaderMaterial).uniforms.uT.value));
  renderer.compile(scene, cam); draw3D(T.rise); draw3D(T.end); tl.time(0); render(0);

  gsap.ticker.add((_t, dms) => {
    const dt = Math.min(0.05, dms / 1000), goal = st.progress * T.end;
    if (st.progress >= 1 && shown === T.end && !dirty && window.scrollY > track_.offsetTop + track_.offsetHeight) return;   // off screen
    let t = shown < 0 ? goal : shown + (goal - shown) * (1 - Math.exp(-dt * 7));
    if (Math.abs(goal - t) < 0.0015) t = goal;
    const v = Math.abs(t - Math.max(0, shown)) / Math.max(dt, 0.008);
    const b = blur + (Math.min(0.3, v * 0.085) - blur) * 0.25;
    eye.x += (eye.tx - eye.x) * 0.06; eye.y += (eye.ty - eye.y) * 0.06;
    const moving = Math.abs(eye.tx - eye.x) + Math.abs(eye.ty - eye.y) > 0.002 && t > T.fly;
    if (t === shown && !dirty && !moving && b < 0.002) { blur = 0; return; }
    blur = b; shown = t; dirty = false;
    tl.time(t); render(t); bar.style.transform = `scaleX(${t / T.end})`;
    root.classList.toggle("is-landed", t > T.end - 0.5);
  });

  return { tl, progress: () => shown / T.end };
}

# Lakshya Saxena: portfolio, scroll edition

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/

- `src/film.ts`: the scroll film. Scene timings are in `T`, camera keys in `layout()`. Scroll length is `.film { height }` in `src/style.css`.
- `src/walls.ts`: pictures on the corridor walls (drawn in code).
- `src/main.ts`: projects corridor, hinged letters and cards, GitHub field.
- `index.html`: all the text.
- `public/reel/l` and `s`: the opening video as 84 frames (1280 and 854 px wide). Shot boundaries are `CUTS` in `src/film.ts`. `room.webp` + `head.webp` are the two layers used to fly past the shoulder into the screen.
- `public/intro/me-beach.webp`: the cut-out that walks in.
- `public/kits`: controls from [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx) and [Cockpit UI](https://github.com/finktheartist/cockpit-ui) (MIT, Justin Finkelman; keep the LICENSE files). `tools/kits/patch.py` lists the edits made.
- Command palette items and the certificate cards are in `src/main.ts`.
- `tools/resume.html`: source of the Resume PDF (print to PDF from Chrome).

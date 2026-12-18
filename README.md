# Lakshya Saxena: portfolio, scroll edition

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/

- `src/film.ts`: the scroll film. Scene timings are in `T`, camera keys in `layout()`. Scroll length is `.film { height }` in `src/style.css`.
- `src/walls.ts`: pictures on the corridor walls (drawn in code).
- `src/main.ts`: projects corridor, hinged letters and cards, GitHub field.
- `index.html`: all the text.
- `public/intro/panel-1..6.jpg`: opening stills, 1600x900; replace a file to swap one. `me-beach.webp` is the cut-out that walks in.
- `tools/resume.html`: source of the Resume PDF (print to PDF from Chrome).

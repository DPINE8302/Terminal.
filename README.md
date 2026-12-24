# Terminal.

[Open Terminal.](https://dpine8302.github.io/Terminal./) · [Desktop mode](https://dpine8302.github.io/Terminal./desktop/)

The original Terminal v1.6 remains the canonical landing page, with all its command history, themes, filesystem, Easter eggs and keyboard interactions. Desktop mode incorporates the windowed portfolio from [Terminal-2.0](https://github.com/DPINE8302/Terminal-2.0), preserving its technical skills, projects, contact, themes and window interactions. It is optional: type `desktop` in the classic shell or click Desktop, and use classic to return.

The original `unlock gui` Easter egg remains available and now includes a real launch link. The `skills` command opens the Technical Skills window. No account or payment is required.

## Source and deployment

The live GitHub Pages branch is `1.6`, serving these root files. `index.html` is classic; `desktop/` contains the production browser assets; `desktop-source/` has the maintainable Vite source without vendored dependencies.

Build from the repository root:

```sh
cd desktop-source
npm ci --ignore-scripts
npm run lint
npm run build
# Copy the contents of dist/ into ../desktop/ before committing
```

The desktop build uses relative asset URLs so it works under the existing `/Terminal./desktop/` Pages path. To inspect both modes locally, serve the repository root with a static file server. The previously published Terminal-2.0 repository and URLs remain unchanged; its original README is retained at desktop-source/UPSTREAM-README.md as historical documentation.

Portfolio by Kirati Rattanaporn (Win / Wiqnnc_). Original classic terminal inspiration: [corsetti.dev](https://www.corsetti.dev).

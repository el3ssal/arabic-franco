# Contributing / المساهمة

Thanks for helping improve Arabic ↔ Franco. / شكرًا لمساعدتك في تحسين الأداة.

- Open an issue first for bugs or feature ideas. / افتح issue الأول للأخطاء أو الأفكار.
- The site is zero-dependency: plain HTML/CSS/JS in `docs/`, no build step.
  Keep it that way. / الموقع من غير dependencies: HTML/CSS/JS بس في `docs/`.
- Never use `innerHTML` with user text; `textContent` only.
- Run `python3 scripts/check_site.py` before opening a PR; CI runs it too.
- If you change app-shell assets, update `CACHE_NAME` in
  `docs/service-worker.js` to the hash the check script prints.
- Keep the interface bilingual (Arabic + English) and RTL-correct.

## Formatting

JavaScript/CSS are formatted with Prettier, pinned so every machine
produces identical output. The site itself stays dependency-free —
Prettier is a dev-only tool fetched on demand, never shipped:

```bash
npx --yes prettier@3.10.2 --write "**/*.{js,mjs,css}"
npx --yes prettier@3.10.2 --check "**/*.{js,mjs,css}"   # what CI runs
```

Scope is code only: hand-maintained bilingual HTML/Markdown/YAML and
generated/data JSON are excluded via `.prettierignore` (reformatting
them would churn RTL content and data without changing behavior).
Config lives in `.prettierrc.json` and matches `.editorconfig`.

Run the behavioral tests with `node tests/converter.test.mjs`; CI runs them too.

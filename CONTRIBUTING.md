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

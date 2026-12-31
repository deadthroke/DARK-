# Тёмный след (Dark Trace) — обновлённый портал

Отдельная статическая версия официального портала детективной игры **«Тёмный след»** с обновлённым нуарным дизайном, анимациями и исправленными багами вёрстки.

Кнопки запуска и архивные ссылки ведут на основную игру: `https://temny-sled-sizers.middlezinnia128.chatgpt.site`.

## Как опубликовать на GitHub Pages (1–2 минуты)

1. Создай новый публичный репозиторий на GitHub (например, `dark-trace`).
2. Подключи его и отправь код из этой папки:
   ```bash
   git remote add origin https://github.com/<ТВОЙ_НИК>/dark-trace.git
   git branch -M main
   git push -u origin main
   ```
3. В репозитории открой **Settings → Pages**.
4. В разделе **Build and deployment** выбери:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Нажми **Save**.
5. Через минуту сайт будет доступен по отдельной ссылке:
   `https://<ТВОЙ_НИК>.github.io/dark-trace/`

*(Файл `.nojekyll` уже добавлен, чтобы GitHub Pages отдавал все файлы напрямую без лишней обработки.)*

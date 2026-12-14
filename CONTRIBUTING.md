# Contributing — frontend

Спасибо за вклад! Работаем по **GitHub Flow** и **Conventional Commits**.

## GitHub Flow

1. `main` всегда в рабочем состоянии (CI `web` зелёный, `pnpm build` проходит).
2. Отвечаешь ветку от актуального `main`: `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>`, `chore/<short-name>`.
3. Вносишь изменения небольшими логичными коммитами (см. ниже).
4. Открываешь Pull Request в `main`: что сделано, зачем, как проверено; ссылка на задачу/issue, если есть.
5. PR проходит CI (job `web`; job `android-apk` — для проверки APK) и ревью (минимум 1 апрув).
6. Мерж — squash-merge, ветка удаляется. Прямые пуши в `main` запрещены.

## Conventional Commits

Формат: `<type>[optional scope]: <description>`

Типы: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Примеры:

```
feat(ui): add counter button on Home
fix(layout): keep nav usable at 360px
ci: publish web-dist artifact
chore(tauri): bump @tauri-apps/cli to ^2
```

Правила: повелительное наклонение («add», не «added»), ≤ 72 символов, без точки в конце. Тело коммита — подробности и мотивы; ломающие изменения — `BREAKING CHANGE:` в футере или `feat!:`.

## Специфика этого репозитория

- Бэкенд не подключаем: никаких `fetch`, `axios`, `WebSocket`, gRPC-клиентов (проверяется grep'ом по `src/`).
- Перед PR: `pnpm install && pnpm build`; lockfile (`pnpm-lock.yaml`) коммитится.
- Не коммитить `node_modules`, `dist`, `src-tauri/target`, `src-tauri/gen/android`, секреты и `token.txt`.
- Стили — обычный CSS, без UI-библиотек.

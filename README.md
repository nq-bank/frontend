# frontend

Базовый фронтенд: React 18 + Vite 5 + TypeScript + React Router, Tauri 2.x для Android APK / desktop.
**Бэкенд не подключён**: никаких API/gRPC/WebSocket — только статичный UI с локальным состоянием (`useState`-счётчик на Home), текст «Backend not connected».

## Требования

- Node.js 20+, pnpm 9 (`corepack enable && corepack prepare pnpm@9 --activate`)
- Для APK/desktop: Rust (stable, `rustup`), JDK 17, Android SDK/NDK (`pnpm tauri android init` создаст `src-tauri/gen/android/`)

## Команды

```bash
pnpm install
pnpm dev            # веб: http://localhost:5173 (страницы / и /about)
pnpm build          # веб-бандл -> dist/

just build          # то же через just
just apk            # tauri android init + tauri android build --apk (debug APK, без подписи)
just desktop        # tauri build (локально, в CI не собирается)
```

Задачи обёрнуты в `justfile` (`just --list`).

## Артефакты

- Веб: `dist/` (CI job `web` → artifact `web-dist`)
- APK: `src-tauri/gen/android/app/build/outputs/apk/universal/debug/app-universal-debug.apk` (CI job `android-apk` → artifact `android-apk`). Сборка debug (`--debug`), подписана debug-ключом и устанавливается на устройство; release APK без подписи Android не устанавливает.

В git не коммитятся: `node_modules`, `dist`, `src-tauri/target`, `src-tauri/gen/android`.

## Структура

```
src/main.tsx        — BrowserRouter + рендер
src/App.tsx         — маршруты / и /about
src/components/Layout.tsx — навигация Home/About
src/pages/Home.tsx  — заголовок, счётчик, «Backend not connected»
src/pages/About.tsx — статика о приложении
src-tauri/          — Tauri 2.x (Cargo.toml, tauri.conf.json, build.rs, src/main.rs, icons/)
```

## CI

`.github/workflows/ci.yml`: два job'а — быстрый `web` (без Rust/Android SDK) и `android-apk` (Rust multi-target + Java 17 + Android SDK/NDK, `tauri android init`, debug APK).

Релиз по тегу: пуш тега `v*` (например `v0.1.0`) запускает тот же CI, а job `android-apk` дополнительно прикладывает собранный `.apk` в GitHub Release этого тега.

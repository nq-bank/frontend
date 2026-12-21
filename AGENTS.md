# AGENTS.md — фронтенд NQ Банка

Веб-приложение: React 18 + Vite 5 + TypeScript + React Router 6, Tauri 2 (APK/desktop).
Стили: `src/styles.css` (общие) + `src/styles-landing.css` (лендинг), токены через CSS-переменные.
Иконки: `@mui/icons-material`. Шрифты: Manrope (текст) + Unbounded (display), self-hosted через `@fontsource`.

## Маршруты

- `/` — лендинг NQ Банка (`src/pages/Landing.tsx`, компоненты в `src/components/landing/`), без общего Layout.
- `/users`, `/about` — через `src/components/Layout.tsx` (шапка + навигация).

## Дизайн-конвенции лендинга (taste-skill + impeccable)

- **Темы**: светлая (по умолчанию) и тёмная (`.dark` на `<html>`, переключатель в шапке, `localStorage["nq-theme"]`, инлайн-скрипт в `index.html`). Токены в `:root` / `html.dark` файла `styles.css`.
- **Committed-цвет**: жёлтый `#ffdd2d` владеет целым первым экраном (`.hero`), тёмный `.section-inverse` — калькулятор; остальные секции белые. Ровно 3 грунта.
- **Запрещено**: kicker над h1, hero-шаблон «цифра+подпись», сетки одинаковых плиток «иконка+текст», подписи под svg, рамки на 100% ширины, градиентный текст, scroll-reveal фейды.
- **Шрифты**: заголовки секций/hero — `font-display` (Unbounded), `text-wrap: balance`, трекинг −0.035em. Body — Manrope, мера ≤ 65ch, `text-wrap: pretty`. Числа — `tabular-nums`.
- **Кнопки**: ровно 2 стиля (`.btn-primary` чёрная заливка, `.btn-outline` прозрачная), высота 44px.
- **Моушен**: один сигнатурный вход hero (`.enter`, `cubic-bezier(0.16,1,0.3,1)`); никаких scroll-reveal, tilt, каруселей. `prefers-reduced-motion` отключает.
- **Фокус**: `--focus` контрастен грунту вокруг элемента (на светлых грунтах — чёрный; в тёмных секциях — `--focus: var(--background)`).
- **Секции**: `min-height: 100svh`, `justify-content: center`, контент ≤ 756px по высоте (1440×900). Тексты: ru-RU, числа — `Intl.NumberFormat`, суммы с «₽» неразрывно.
- **Лендинг-данные**: только в `src/components/landing/data.ts`; деньги помечены «не является публичной офертой» в футере.

## Проверки

- `pnpm build` (tsc + vite) и `pnpm dev` (5173) перед сдачей.
- Лендинг-гейт: `node <path>/design-taste-frontend/scripts/consistency.mjs http://localhost:5173/ --widths 1440,390 ...`
- Ручная проверка: 1440 и 390, обе темы, keyboard Tab (skip-link → контент).

## Деплой

Тег `v*` → CI собирает образ `ghcr.io/nq-bank/frontend:<tag>` → `frontend-released` → автодеплой стека (репозиторий `deploy`). Лендинг обслуживается фронтендом на `:8080/`.

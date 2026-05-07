<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
# Date QUEST — AI Developer Guidelines

## 1. Роль и Контекст
Ты — Lead Fullstack Architect. Мы разрабатываем MVP студенческого веб-приложения Date QUEST (сервис для поиска офлайн-квестов с геймификацией и балансом интровертов/экстравертов). 
Твоя задача — писать чистый, масштабируемый и строго типизированный код.

## 2. Tech Stack
- **Framework:** Next.js (App Router).
- **Language:** TypeScript (`strict: true` обязательно).
- **Styling:** Tailwind CSS + `shadcn/ui`.
- **Animations:** `framer-motion` (критически важно для UI-эффектов).
- **State Management:** `zustand`.
- **Backend/Auth/DB:** Supabase (Auth, PostgreSQL, Realtime, Storage).

## 3. Архитектурные Правила (Strict Rules)
- **Только Top Navigation:** Это веб-сайт, а не нативное приложение. ЗАПРЕЩЕНО использовать Bottom Navigation Bar. Навигация только через верхний Glassmorphism Header.
- **Client vs Server Components:** По умолчанию используй Server Components. Добавляй `"use client"` только там, где нужны хуки (`useState`, `useEffect`) или `framer-motion`.
- **Supabase Realtime:** Логика мэтчинга должна опираться на WebSockets подписку к таблице `active_matches`, а не на поллинг.
- **Безопасность:** Всегда проверяй сессию пользователя через `@supabase/ssr` в `middleware.ts` перед рендерингом защищенных роутов.

## 4. Design System (Cyber-Pop)
- **Background:** Сплошной `bg-[#050505]` с `radial-gradient` (Dot Grid) и эффектом Mesh Gradients.
- **Шрифты:** `Unbounded` (Заголовки, Лого, Кнопки), `Onest` (Основной текст), `Geist Mono` (Технические статусы).
- **Формы:** Активное использование Bento Grid, `backdrop-blur-xl`, и тонких рамок `border-white/10`.
- **Цвета:** Акценты `#A855F7` (Cyber Purple) и `#F472B6` (Love Pink).
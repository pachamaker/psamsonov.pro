# Pavel Samsonov — Hugo CV

Одностраничное резюме на Hugo Extended с полноценной светлой/тёмной темой, лениво появляющимся floating-баром (CTA + статус), модалкой отзывов и адаптированным контентом на EN/RU.

## Требования и запуск
- Hugo Extended ≥ `0.145.0` (сборка тестировалась на `0.145.x`).
- Dev-сервер: `hugo server -D` → открой `http://localhost:1313` и `/ru` для локализации.
- Продакшн: `hugo --minify --baseURL "https://psamsonov.pro/"` (артефакт в `public/`, не коммитим).
- При локальной отладке абсолютных ссылок используй `--disableFastRender`.

## Где лежит контент
- `data/home/en.yaml`, `data/home/ru.yaml` — описание секций (hero, навыки, достижения, pet projects, опыт, testimonials).
- `data/ui/en.yaml`, `data/ui/ru.yaml` — UI-строки: заголовки блоков, подписи кнопок, тексты подсказок, лейблы floating-интерфейса.
- `data/profile.yaml` — аватар, email, список соцсетей (используется в hero + floating bar).
- `content/en/_index.md`, `content/ru/_index.md`, `content/*/readme.md` — markdown-страницы (например manager README).
- `static/images/` — SVG-аватар и логотипы компаний.

## Макеты и стили
- `layouts/_default/baseof.html` — базовый layout; подключение CSS/JS, schema.org и тему.
- `layouts/partials/home/*` — блоки главной страницы (hero, skills, usefulness, experience, testimonials и т.д.).
- `layouts/partials/layout/*` — общие partials: хедер, футер, floating island, scripts.
- `assets/css/` — разбитые по назначению стили (`base.css`, `components.css`, `testimonials.css`, `theme-light.css`, `print.css`, `language-switcher.css`).
- `assets/js/` — `header.js` (время/мобильное меню), `theme-toggle.js`, `ui.js` (floating island, lazy-блоки, mobile toggles), `testimonials.js`.

## Кастомизация
- Чтобы обновить тексты или бейджи, правь только YAML-файлы в `data/home` и `data/ui`.
- Floating bar, language switcher и CTA настраиваются через `data/profile.yaml` и `data/ui/<lang>.yaml`; верстка — `layouts/partials/layout/floating-island.html` и `language-switcher.html`.
- Testimonials/experience используют общие JS-хуки: если добавляешь новый блок с ленивой анимацией, достаточно повесить атрибут `data-lazy-block`.
- Цветовые темы задаются классами `html.light/.dark` (автоматическое определение в `assets/js/theme-init.js`, переключатель в `theme-toggle.js`).

## Фичи
- **Lazy UI** — language switcher, floating bar, CTA и подсказки отзывов появляются только после скролла/IntersectionObserver, что снижает CLS.
- **Modal testimonials** — слайдер + сетка, данные берутся из YAML, управление через `assets/js/testimonials.js`.
- **Мобильный опыт** — секция “Мои достижения/Опыт” поддерживает аккордеон на мобильных с индивидуальными лейблами (настраиваются в `data/ui`).
- **PDF** — кнопка `PDF` вызывает `window.print()`; для корректной печати включи фон в диалоге браузера.
- **Share** — на мобильных используется `navigator.share`, fallback — копирование ссылки через Clipboard API.

## Проверка перед публикацией
1. `hugo` — убедись, что сборка проходит без ошибок/варнингов.
2. В DevTools проверь CLS: floating bar и language switcher должны проявляться без скачков (включены предзагруженные стили).
3. Lighthouse/PageSpeed — основной CSS не ленивый; шрифты подключаются с `font-display: swap;`.

## Полезные команды
```bash
# локальный сервер
hugo server -D

# продакшн-сборка
hugo --minify --baseURL "https://psamsonov.pro/"
```

## Поддержка и TODO
- Перевести оставшиеся хардкоды в YAML/данные.
- Вынести тему в отдельный Hugo theme package для переиспользования.

## Page Insight
![Page Insight](static/image.png)
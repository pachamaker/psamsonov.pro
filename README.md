# Pavel Samsonov – Hugo CV site

Одностраничное резюме на Hugo с поддержкой двух языков (EN по умолчанию, RU на `/ru`), шарингом, экспортом в PDF через нативный диалог печати и кастомными иконками компаний.

## Быстрый старт
- Требуется Hugo Extended (проверено на `0.145.x`).
- Запуск: `hugo server -D` и открой `http://localhost:1313` (`/ru` для русской версии).
- Продакшн-сборка: `hugo --minify --baseURL "https://psamsonov.pro/"` → результат в `public/` (каталог не хранится в репозитории).
- Локально: `hugo server --baseURL "http://localhost:1313/" --disableFastRender` (если нужно видеть абсолютные ссылки без localhost в sitemap — собирай продакшн-командой выше).

## Где лежат данные
- `hugo.toml` — все тексты/списки для секций, профайл, соцсети, опыт, навыки, проекты; разделено по языкам в блоках `[languages.en.params]` и `[languages.ru.params]`.
- `content/en/_index.md`, `content/ru/_index.md` — корневые страницы для маршрутов `/` и `/ru`.
- Логотипы/аватар и образование: `static/images/` (profile.svg и логотипы компаний в SVG; образование задаётся в `hugo.toml`).

## Кастомизация блоков
- Хиро и соцсети: правь параметры в `hugo.toml` (`profile_image`, `description`, ссылки).
- Опыт, проекты, навыки: списки в `hugo.toml` (`experience`, `projects_sections`, `skills`).
- Переключатель языка + PDF/Share: `layouts/partials/language-switcher.html`, стили `assets/css/language-switcher.css`.
- Основной шаблон страницы: `layouts/index.html`; общий каркас/метатеги: `layouts/_default/baseof.html`.

## PDF и шаринг
- Кнопка PDF вызывает нативное окно печати (`window.print()`); для корректной заливки включи в диалоге опцию «Print backgrounds».
- Кнопка шаринга (показывается на мобилках) использует `navigator.share`, иначе копирует ссылку в буфер.

## Статика и очистка
- Сгенерированные каталоги `public/` и `isableFastRender/` удалены и не должны коммититься.
- Убраны неиспользуемые демо-проекты из `hugo.toml` и лишние изображения в `static/images/`.

## Структура
- `layouts/` — шаблоны (страница, базовый layout, частичные).
- `assets/css/` — кастомные стили.
- `static/` — статика, доступная как есть.
- `content/` — markdown-страницы для языков.

## Проверка
- Локальный превью: `hugo server -D`.
- Продакшн: `hugo --minify` (использует те же шаблоны/данные).***

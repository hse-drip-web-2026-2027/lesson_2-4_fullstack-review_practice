# Практика 2-4. От JavaScript до своего API

К концу занятия кнопка на странице получает заявки от вашего Node.js-сервера и показывает их в веб-компонентах. Мы пройдём шесть шагов в одной папке, с одним `package.json`.

Сначала выполните [подготовку](SETUP.md). На занятии ничего устанавливать не нужно.

## Что уже лежит в проекте

- `index.html`, `src/main.js` и `src/style.css`: работающая страница с двумя заявками.
- `src/components/booking-card.ts`: разметка будущего компонента и четыре места для правок. Пока файл не подключён.
- `server/server.ts` и `server/storage.ts`: каркас сервера и чтение файла. Маршрут добавим на шаге 5.
- `src/parse-bookings.ts`: готовая проверка ответа API. Она понадобится на шаге 6.
- `tools`: вспомогательный запуск и проверка установленных пакетов. Эти файлы не меняем.

Не открывайте `index.html` двойным щелчком. Используйте адрес запущенного сервера. Все команды ниже выполняются из папки с `package.json`.

## Шаг 1. Проверяем обычный JavaScript · 3 минуты

В терминале А запустите:

```bash
npm run start:plain
```

Оставьте его работающим и откройте http://127.0.0.1:5174. Для коротких команд откройте терминал Б в той же папке.

Найдите в `src/main.js` массив `initialBookings`, функцию `render` и вызов `loadBookings()`. Массив содержит данные, `render` создаёт элементы страницы, `loadBookings` передаёт массив в `render`.

**Проверка:** две карточки, Анна и Иван. Обновление показывает те же данные. Найдите в `index.html` строку, которая подключает `main.js`.

## Шаг 2. Добавляем TypeScript · 7 минут

Поведение страницы сохраняется. TypeScript поможет проверить, какие данные мы передаём функции. Браузер получит JavaScript, который создаст `tsc`.

Переименуйте `src/main.js` в `src/main.ts` средствами редактора. Старого файла с расширением `.js` в `src` остаться не должно.

Создайте `src/models/booking.ts` с содержимым ниже.

<!-- fragment:2 -->
```ts
export type BookingStatus = 'new' | 'confirmed';

export interface Booking {
  id: string;
  name: string;
  seats: number;
  status: BookingStatus;
  source: 'web';
}
```

`Booking` описывает одну заявку. `BookingStatus` разрешает два значения статуса. `source` пока всегда равно строке `web`.

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
const initialBookings = [
```

Замените его на:

<!-- fragment:3 -->
```ts
import type { Booking } from './models/booking.js';

const initialBookings: Array<Booking> = [
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
const listElement = document.querySelector('#list');
const messageElement = document.querySelector('#message');
const refreshElement = document.querySelector('#refresh');
```

Замените его на:

<!-- fragment:4 -->
```ts
const listElement = document.querySelector<HTMLDivElement>('#list');
const messageElement = document.querySelector<HTMLParagraphElement>('#message');
const refreshElement = document.querySelector<HTMLButtonElement>('#refresh');
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
function render(bookings) {
```

Замените его на:

<!-- fragment:5 -->
```ts
function render(bookings: Booking[]): void {
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
  message.textContent = 'Источник: массив в main.js';
```

Замените его на:

<!-- fragment:6 -->
```ts
  message.textContent = 'Источник: массив в main.ts';
```

Создайте `tsconfig.json` с содержимым ниже.

<!-- fragment:7 -->
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "rootDir": "src",
    "outDir": "compiled",
    "noEmitOnError": true,
    "types": []
  },
  "files": [
    "src/main.ts"
  ]
}
```

`strict` включает строгую проверку. `rootDir` задаёт папку исходников, `outDir` — папку результата. `files` указывает точку входа: TypeScript также проверит её импорты. Пока неподключённые заготовки компонента и API в эту проверку не входят.

В `package.json` добавьте или замените следующие поля внутри объекта `scripts`. Остальные команды, `devDependencies` и другие поля сохраните. Между полями JSON нужны запятые:

<!-- fragment:8 -->
```json
{
  "compile": "tsc -p tsconfig.json",
  "typecheck": "tsc -p tsconfig.json --noEmit"
}
```

В `index.html` найдите следующий фрагмент целиком:

```html
  <script type="module" src="/src/main.js"></script>
```

Замените его на:

<!-- fragment:9 -->
```html
  <script type="module" src="/compiled/main.js"></script>
```

В терминале Б выполните `npm run compile`. После успешного завершения обновите страницу: она снова показывает Анну и Ивана. В папке `compiled` появился `main.js`. При изменении TS на этом шаге команду компиляции нужно повторять вручную.

Посмотрите на `Array<Booking>`: это массив заявок. Запись `Booking[]` в параметре `render` означает то же самое. `import type` нужен проверке типов и исчезает из JS. В пути импорта указано `.js`, потому что после компиляции браузер работает с JS-модулями. TypeScript при проверке находит соответствующий `.ts`.

**Проверка ошибки:** в исходной заявке временно замените `seats: 1` на `seats: '1'`. Выполните `npm run typecheck`. Ожидается сообщение о несовместимости `string` и `number`. Верните число, выполните `npm run compile` и убедитесь, что ошибок нет.

Проверка DOM после `querySelector` нужна, потому что элемент может отсутствовать. Переменные `list`, `message` и `refresh` создаются после этой проверки и содержат найденные элементы.

**Если страница пуста:** проверьте успешную компиляцию и путь `/compiled/main.js` в `index.html`. При ошибке типов новый JS не создаётся, а предыдущий файл может остаться на диске. Видимая страница сама по себе не доказывает успешную проверку.

## Шаг 3. Подключаем Vite · 7 минут

В терминале А остановите `start:plain` сочетанием Ctrl+C. Теперь страницы будет отдавать Vite. В этом шаге переключаем точку входа обратно на исходный файл и подключаем ресурсы через импорты.

В `package.json` добавьте или замените следующие поля внутри объекта `scripts`. Остальные команды, `devDependencies` и другие поля сохраните. Между полями JSON нужны запятые:

<!-- fragment:10 -->
```json
{
  "dev": "vite",
  "build": "npm run typecheck && vite build",
  "preview": "vite preview"
}
```

Создайте `vite.config.ts` с содержимым ниже.

<!-- fragment:11 -->
```ts
import { defineConfig } from 'vite';

export default defineConfig({
  server: { host: '127.0.0.1', port: 5174, strictPort: true },
  preview: { host: '127.0.0.1', port: 4174, strictPort: true },
});
```

Адрес и порт заданы явно. `strictPort` останавливает запуск при занятом порте, чтобы мы случайно не открыли другой сервер.

В `index.html` найдите следующий фрагмент целиком:

```html
  <script type="module" src="/compiled/main.js"></script>
```

Замените его на:

<!-- fragment:12 -->
```html
  <script type="module" src="/src/main.ts"></script>
```

В `index.html` найдите следующий фрагмент целиком:

```html
  <link rel="stylesheet" href="/src/style.css">
```

Удалите его.

В `index.html` найдите следующий фрагмент целиком:

```html
<header><img id="logo" src="/src/workshop.svg" alt="" width="48" height="48">
```

Замените его на:

<!-- fragment:14 -->
```html
<header><img id="logo" alt="" width="48" height="48">
```

В `src/main.ts` добавьте в начало файла:

<!-- fragment:15 -->
```ts
import './style.css';
import logoUrl from './workshop.svg';
const logo = document.querySelector<HTMLImageElement>('#logo');
if (logo) logo.src = logoUrl;
```

В `tsconfig.json` найдите следующий фрагмент целиком:

```json
"types": []
```

Замените его на:

<!-- fragment:16 -->
```json
"types": ["vite/client"]
```

В терминале А выполните `npm run dev`. Откройте прежний адрес http://127.0.0.1:5174. В терминале Б выполните `npm run build`.

**Проверка:** карточки, стили и значок видны. В `dist` появились HTML и ресурсы сборки. Vite обрабатывает импорты CSS и SVG. Поле `types` в `tsconfig.json` подключает описание типов этих импортов из `vite/client`. Это описание типов, оно не запускает Vite.

Верните на минуту ошибку `seats: '1'` и запустите `npm run build`. Проверка типов должна остановить команду до сборки. Исправьте число и повторите сборку. Vite умеет преобразовывать TS, а проверку типов в нашей команде отдельно запускает `tsc`.

Папка `compiled` больше не нужна странице. Её можно оставить до конца занятия: Vite использует `src/main.ts`.

**Если порт занят:** проверьте, что остановлен `start:plain`. **Если TypeScript не понимает SVG:** проверьте поле `types` в `tsconfig.json` и имя импортируемого файла.

## Шаг 4. Собираем один веб-компонент · 10 минут

Vite оставьте запущенным в А. Откройте `src/components/booking-card.ts`. Конструктор уже создаёт заголовок, подпись, кнопку и Shadow DOM. Прочитайте его: это та же работа с DOM, которая раньше находилась в `render`.

Добавим передачу данных и событие. Один класс будет создавать обе карточки. Кнопка каждой карточки просит приложение обновить весь список.

В `src/components/booking-card.ts` найдите следующий фрагмент целиком:

```ts
  // STEP 4A: данные
```

Замените его на:

<!-- fragment:17 -->
```ts
  set booking(value: Booking) {
    this.bookingId = value.id;
    this.heading.textContent = value.name;
    this.detail.textContent = `${value.seats} участн. Статус: ${value.status}`;
  }
```

В `src/components/booking-card.ts` найдите следующий фрагмент целиком:

```ts
    // STEP 4B: событие
```

Замените его на:

<!-- fragment:18 -->
```ts
    this.dispatchEvent(new CustomEvent('booking-refresh', {
      detail: { id: this.bookingId },
      bubbles: true,
    }));
```

В `src/components/booking-card.ts` найдите следующий фрагмент целиком:

```ts
  // STEP 4C: подключение и отключение
```

Замените его на:

<!-- fragment:19 -->
```ts
  connectedCallback() {
    this.button.addEventListener('click', this.handleRefresh);
  }

  disconnectedCallback() {
    this.button.removeEventListener('click', this.handleRefresh);
  }
```

В `src/components/booking-card.ts` найдите следующий фрагмент целиком:

```ts
// STEP 4D: регистрация
```

Замените его на:

<!-- fragment:20 -->
```ts
customElements.define('booking-card', BookingCard);
```

В `src/main.ts` добавьте в начало файла:

<!-- fragment:21 -->
```ts
import { BookingCard } from './components/booking-card.js';
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
    const card = document.createElement('article');
    card.className = 'card';
    const title = document.createElement('h2');
    title.textContent = booking.name;
    const detail = document.createElement('p');
    detail.textContent = `${booking.seats} участн. Статус: ${booking.status}`;
    card.append(title, detail);
    list.append(card);
```

Замените его на:

<!-- fragment:22 -->
```ts
    const card = new BookingCard();
    card.booking = booking;
    list.append(card);
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
refresh.addEventListener('click', loadBookings);
```

Замените его на:

<!-- fragment:23 -->
```ts
list.addEventListener('booking-refresh', loadBookings);
refresh.addEventListener('click', loadBookings);
```

В терминале Б выполните `npm run typecheck`. На странице снова две карточки, теперь с кнопками «Обновить данные».

**Проверка:** нажмите кнопку внутри карточки. Пока она снова показывает локальный массив. В DevTools, вкладка Elements, раскройте `booking-card`: внутри находится `#shadow-root`. Стили кнопки заданы внутри компонента. Свойство `booking` передаёт объект, а setter обновляет текст.

`this.dispatchEvent` отправляет событие с самого `booking-card`. `bubbles: true` позволяет обработчику на `list` его получить. Для события, отправленного из внутренней кнопки через границу Shadow DOM, понадобился бы также `composed: true`. В нашем коде отправитель — сам внешний элемент.

В `connectedCallback` мы подписываемся на клик, в `disconnectedCallback` снимаем ту же функцию `handleRefresh`. Это нужно и при удалении карточек функцией `replaceChildren`.

**Если карточки пустые:** проверьте `card.booking = booking`. **Если кнопка не работает:** сравните имя `booking-refresh` в компоненте и в `main.ts`, проверьте регистрацию `customElements.define`.

## Шаг 5. Добавляем GET-эндпоинт · 8 минут

Откройте `server/server.ts`. `createServer` вызывает обработчик на каждый запрос. `sendJson` отправляет статус и JSON. Готовая `readBookings` читает `data/bookings.json`. Сейчас сервер отвечает 404 на любой путь — это ожидаемое состояние заготовки.

Создадим одну обработку сочетания метода и адреса: `GET /api/bookings`.

В `server/server.ts` найдите следующий фрагмент целиком:

```ts
    // STEP 5: маршрут GET
```

Замените его на:

<!-- fragment:24 -->
```ts
    if (req.method === 'GET' && path === '/api/bookings') {
      const bookings = await readBookings();
      sendJson(res, 200, bookings);
      return;
    }
```

В `package.json` добавьте или замените следующие поля внутри объекта `scripts`. Остальные команды, `devDependencies` и другие поля сохраните. Между полями JSON нужны запятые:

<!-- fragment:25 -->
```json
{
  "dev:api": "node server/server.ts",
  "typecheck": "tsc -p tsconfig.json --noEmit && tsc -p tsconfig.server.json"
}
```

Замените содержимое `vite.config.ts` целиком:

<!-- fragment:26 -->
```ts
import { defineConfig } from 'vite';

const proxy = { '/api': 'http://127.0.0.1:3004' };

export default defineConfig({
  server: { host: '127.0.0.1', port: 5174, strictPort: true, proxy },
  preview: { host: '127.0.0.1', port: 4174, strictPort: true, proxy },
});
```

Запросы к `/api` Vite передаст серверу на порту 3004. Одинаковое правило нужно и для разработки, и для просмотра сборки.

В терминале Б выполните `npm run typecheck`. Затем в нём же запустите `npm run dev:api` и оставьте процесс работающим. Откройте третий терминал В для коротких команд.

В терминале А перезапустите Vite: Ctrl+C, затем `npm run dev`. Теперь работают два процесса из одного проекта:

| Терминал | Команда | Адрес |
| --- | --- | --- |
| А | `npm run dev` | http://127.0.0.1:5174 |
| Б | `npm run dev:api` | http://127.0.0.1:3004 |
| В | проверки и сборка | Без постоянного процесса |

**Проверка:** откройте http://127.0.0.1:3004/api/bookings, затем http://127.0.0.1:5174/api/bookings. Оба адреса должны вернуть массив с Анной и Иваном. По адресу http://127.0.0.1:3004/api/missing ожидается `{"error":"Маршрут не найден"}` и статус 404 в Network.

После правки `server.ts` сервер нужно перезапустить. Используем Node.js с поддержкой удаления аннотаций типов, но типы отдельно проверяет `tsc`. `tsconfig.server.json` уже подготовлен: серверу доступны типы Node.js, клиенту — типы браузера.

**Если вместо JSON пришёл HTML:** проверьте адрес `/api/bookings` и перезапуск Vite после изменения proxy. **Если сервер не отвечает:** прочитайте первую ошибку в терминале Б. Пока основная страница всё ещё показывает локальный массив — запрос подключим следующим шагом.

## Шаг 6. Получаем данные с сервера · 10 минут

Теперь заменяем источник данных в `src/main.ts`. Компонент и его свойство `booking` остаются прежними. С запросом работает приложение.

В `src/main.ts` добавьте в начало файла:

<!-- fragment:27 -->
```ts
import { parseBookings } from './parse-bookings.js';
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
function loadBookings() {
  render(initialBookings);
  message.textContent = 'Источник: массив в main.ts';
}
```

Замените его на:

<!-- fragment:28 -->
```ts
let loading = false;

async function loadBookings(): Promise<void> {
  if (loading) return;
  loading = true;
  refresh.disabled = true;
  message.textContent = 'Загружаем заявки…';
  try {
    const response = await fetch('/api/bookings');
    if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
    const data: unknown = await response.json();
    const bookings = parseBookings(data);
    render(bookings);
    message.textContent = `Источник: API. Заявок: ${bookings.length}`;
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Неизвестная ошибка';
    message.textContent = `Не удалось обновить список. ${reason}. Показаны последние полученные данные.`;
  } finally {
    loading = false;
    refresh.disabled = false;
  }
}
```

В `src/main.ts` найдите следующий фрагмент целиком:

```ts
const initialBookings: Array<Booking> = [
  { id: 'b1', name: 'Анна', seats: 1, status: 'confirmed', source: 'web' },
  { id: 'b2', name: 'Иван', seats: 1, status: 'new', source: 'web' },
];
```

Удалите его.

`loading` защищает от повторного запроса, пока предыдущий не закончился. `response.ok` проверяет статус HTTP. `response.json()` читает тело ответа, а готовая `parseBookings` проверяет его поля. Тип `Booking` сам по себе данные из сети не проверяет.

В `catch` показываем причину ошибки и оставляем последние карточки. `finally` возвращает возможность обновления и при успехе, и при ошибке.

### Проверяем результат

1. Откройте DevTools → Network и нажмите «Обновить список». Найдите `bookings`: метод GET, статус 200, две заявки в Response. На странице написано «Источник: API. Заявок: 2».
2. В `data/bookings.json` замените имя Анны на «Анна Петрова» и сохраните файл. Нажмите кнопку внутри её карточки. Имя должно обновиться без перезагрузки страницы. Верните «Анна» и обновите ещё раз. Это доказывает, что данные пришли из файла сервера.
3. Остановите API в терминале Б. Нажмите обновление. Должно появиться сообщение об ошибке, последние карточки остаются видны. Через proxy ошибка может прийти как HTTP 500, поэтому не ожидаем единственный текст сетевого исключения.
4. Запустите API снова и повторите запрос. Сообщение об ошибке исчезнет, кнопка снова работает.
5. В терминале В выполните `npm run build`, затем `npm run preview`. Откройте http://127.0.0.1:4174 и повторите обновление списка. API в Б продолжает работать. На этом адресе проверяем `dist`, а не исходники Vite.

**Небольшое самостоятельное изменение:** в setter `booking` поменяйте подпись `участн.` на `Участников:` перед числом. Покажите, почему одна правка меняет обе карточки. Затем снова соберите проект, если проверяете через preview.

**Результат:** один проект, один компонент с двумя экземплярами, один GET-эндпоинт и работающий запрос. Покажите, где объявлен тип, где создаётся компонент, где отправляется запрос и где сервер читает файл. Объясните, почему `npm run build` не заменяет запуск API.

Если первый запрос не удался, карточек ещё нет: «последние полученные данные» в этом случае — пустой список. Начните диагностику с ответа `/api/bookings` и терминала API.

## Если не успеваете

Сначала покажите преподавателю номер шага, изменённый файл и первую ошибку. Не удаляйте свою попытку и не переустанавливайте пакеты наугад.

После шага 4 есть точка продолжения `after-component`. Преподаватель поможет применить её к копии проекта с уже установленными зависимостями. Продолжите с шага 5 и самостоятельно проверьте API и запрос. Опора помогает продолжить занятие, но не означает, что предыдущие шаги уже освоены.

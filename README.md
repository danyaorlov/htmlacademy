# Vue-Pizza · 5.15 · Данные сервера и отправка заказов

## Запуск

В корне Vue-Pizza запустите Docker Desktop и выполните

```sh
docker compose up -d --build
cd frontend
npm ci
npm run dev
```

Откройте http://127.0.0.1:8080. Документация API доступна по адресу http://127.0.0.1:3000/explorer. Данные демонстрационного пользователя находятся в `backend/src/factory/users.json`. Для остановки фронтенда нажмите Ctrl+C, затем из корня проекта выполните `docker compose down`.

Для этапов 01–15 достаточно открыть папку `frontend`, выполнить `npm ci` и `npm run dev`. Этап 16 использует сервер для входа, а начиная с этапа 17 он нужен и для меню. На ранних этапах статические страницы и элементы без действий соответствуют последовательности курса.

## Проверка

В папке `frontend` выполните `npm run build`. Для запуска шести тестов в ветке task-7.11 выполните `npm run test:unit -- --run --threads=false`.

[Программа курса](https://up.htmlacademy.ru/univer-vue/2) · [Исходный шаблон и сервер HTML Academy](https://github.com/htmlacademy/vue-third-pizza-start-source)

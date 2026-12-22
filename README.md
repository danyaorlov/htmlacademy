# Vue-Pizza · HTML Academy

В main находится итоговая версия. Каждая ветка содержит проект на момент выполнения задания.

- [1.22 · Вёрстка компонентов](https://github.com/danyaorlov/htmlacademy/tree/task-1.22)
- [1.34 · Данные и списки](https://github.com/danyaorlov/htmlacademy/tree/task-1.34)
- [1.40 · Стили компонентов](https://github.com/danyaorlov/htmlacademy/tree/task-1.40)
- [2.6 · AppDrag и AppDrop](https://github.com/danyaorlov/htmlacademy/tree/task-2.6)
- [2.13 · Компоненты конструктора](https://github.com/danyaorlov/htmlacademy/tree/task-2.13)
- [2.15 · Связь компонентов](https://github.com/danyaorlov/htmlacademy/tree/task-2.15)
- [3.5 · Общие стили и AppCounter](https://github.com/danyaorlov/htmlacademy/tree/task-3.5)
- [3.14 · Маршруты и динамические шаблоны](https://github.com/danyaorlov/htmlacademy/tree/task-3.14)
- [3.23 · Страницы приложения](https://github.com/danyaorlov/htmlacademy/tree/task-3.23)
- [4.7 · Подключение Pinia](https://github.com/danyaorlov/htmlacademy/tree/task-4.7)
- [4.11 · Начальное состояние](https://github.com/danyaorlov/htmlacademy/tree/task-4.11)
- [4.15 · Геттеры и расчёт цены](https://github.com/danyaorlov/htmlacademy/tree/task-4.15)
- [4.20 · Методы хранилищ](https://github.com/danyaorlov/htmlacademy/tree/task-4.20)
- [4.22 · Подключение хранилищ к интерфейсу](https://github.com/danyaorlov/htmlacademy/tree/task-4.22)
- [5.11 · HTTP и CRUD-сервисы](https://github.com/danyaorlov/htmlacademy/tree/task-5.11)
- [5.13 · Авторизация и защита маршрутов](https://github.com/danyaorlov/htmlacademy/tree/task-5.13)
- [5.15 · Данные сервера и отправка заказов](https://github.com/danyaorlov/htmlacademy/tree/task-5.15)
- [6.8 · Анимации](https://github.com/danyaorlov/htmlacademy/tree/task-6.8)
- [7.11 · Тесты Vitest](https://github.com/danyaorlov/htmlacademy/tree/task-7.11)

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

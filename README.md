# EventFlow

## Описание идеи проекта

`EventFlow` — pet-проект платформы управления мероприятиями и регистрациями в микросервисной архитектуре.

Основная бизнес-идея:
- организатор создает и публикует мероприятие;
- пользователь регистрируется на мероприятие;
- система проверяет квоты и ограничения;
- уведомления и фоновые операции обрабатываются асинхронно;
- аналитика и read-модели обновляются через поток событий.

Проект ориентирован на демонстрацию практики `Symfony + DDD + Onion + CQRS` с реальной инфраструктурой (`Redis`, `RabbitMQ`, `Kafka`, `Prometheus`, `Grafana`, `Docker`).

## Описание сервисов и взаимодействия

### `gateway` (Nginx)
- Единая точка входа в систему.
- Роутинг:
  - `/` -> `frontend`
  - `/api/*` -> `bff-service`

### `frontend` (Next.js)
- Пользовательский интерфейс.
- Работает только через `bff-service`, напрямую в доменные сервисы не обращается.

### `bff-service` (Symfony)
- BFF-слой (`Backend for Frontend`): API, адаптированное под потребности UI.
- Агрегирует данные из доменных сервисов и возвращает фронту единый контракт.

### `catalog-service` (Symfony)
- Отвечает за каталог мероприятий: создание, публикация, параметры билетов/квот.
- Публикует доменные/интеграционные события в `Kafka`.

### `registration-service` (Symfony)
- Отвечает за регистрацию пользователя на мероприятие.
- Проверяет бизнес-правила и ограничения, работает с квотами.
- Использует `Redis` для быстрых проверок/кэша.
- Публикует события в `Kafka`, ставит задачи в `RabbitMQ` (через асинхронный поток обработки).

### `notification-service` (Symfony)
- Отвечает за отправку уведомлений (email/push/webhook) по событиям и задачам из очередей.
- Работает асинхронно через `RabbitMQ`.

### `projection-service` (Symfony)
- Потребляет события из `Kafka`.
- Строит проекции/read-модели для быстрых запросов и аналитики.

### Как сервисы общаются
- Синхронно: `frontend` -> `gateway` -> `bff-service` -> (внутренние HTTP-вызовы в доменные сервисы).
- Асинхронно:
  - `Kafka` — обмен доменными событиями между сервисами.
  - `RabbitMQ` — фоновые задачи и надежная доставка команд на обработку.

## Стек технологий

- Язык и backend:
  - `PHP 8.3`
  - `Symfony`
- Frontend:
  - `Next.js` (React, TypeScript)
- Архитектурные подходы:
  - `DDD`
  - `Onion Architecture`
  - `CQRS`
- Хранилища и брокеры:
  - `PostgreSQL` (отдельная БД на сервис)
  - `Redis`
  - `RabbitMQ`
  - `Kafka (KRaft mode, без Zookeeper)`
- Наблюдаемость:
  - `Prometheus`
  - `Grafana`
- Оркестрация локальной среды:
  - `Docker`
  - `Docker Compose`

## Ссылки для просмотра сервисов

- Gateway (основной вход): [http://localhost:8080](http://localhost:8080)
- Frontend (напрямую): [http://localhost:3001](http://localhost:3001)
- RabbitMQ UI: [http://localhost:15672](http://localhost:15672)
- Kafka UI: [http://localhost:8081](http://localhost:8081)
- Prometheus: [http://localhost:9090](http://localhost:9090)
- Grafana: [http://localhost:3000](http://localhost:3000) (`admin/admin`)

## Полезные команды

### Запуск и остановка

```bash
docker compose up -d --build
docker compose down
```

### Запуск с воркерами

```bash
docker compose --profile workers up -d --build
```

### Статус и логи

```bash
docker compose ps
docker compose logs -f
docker compose logs -f frontend
docker compose logs -f gateway
```

### Перезапуск отдельного сервиса

```bash
docker compose up -d --build frontend
docker compose up -d --build gateway
docker compose up -d --build bff-service
```

### Проверка валидности compose-конфига

```bash
docker compose config
```

### Локальные команды frontend

```bash
cd services/frontend
npm install
npm run dev
npm run build
```

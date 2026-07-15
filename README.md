# database

PostgreSQL + [Adminer](https://www.adminer.org/) для просмотра содержимого БД. Схема, миграции и сид тестовых данных (продавцы, категории, товары) — на TypeORM, живут в `marketplace/backend` (см. `marketplace/backend/src/data-source.ts`, `src/migrations/`, `src/database/seed.ts`), а не здесь: TypeORM гоняет миграции через `DataSource` самого NestJS-приложения, а не отдельным пакетом.

## Запуск

```bash
npm install
./restart-local.sh         # или ./restart-dev.sh / ./restart-prod.sh —
                           # останавливает и заново поднимает postgres +
                           # adminer, создаёт общую сеть kiyim-network
                           # (нужна marketplace/)

cd ../marketplace/backend
npm run migration:run      # создаёт таблицы
npm run seed                # заполняет тестовыми продавцами/товарами
```

`restart-local.sh` / `restart-dev.sh` / `restart-prod.sh` читают `.env.local` /
`.env.dev` / `.env.prod` соответственно (по умолчанию все три одинаковые — у
postgres/adminer нет разницы между режимами, разделение сделано только для
единообразия с проектом `marketplace`, где `local` реально отличается hot reload).

## Просмотр БД

Открыть [http://localhost:8080](http://localhost:8080) (Adminer):

- System: PostgreSQL
- Server: postgres (имя сервиса в docker-compose, если открываете снаружи контейнера — `localhost`)
- Username/Password/Database: значения из `.env`

## Полезные команды

```bash
npm run db:down     # остановить контейнеры
```

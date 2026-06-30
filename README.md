# database

PostgreSQL + [Adminer](https://www.adminer.org/) для просмотра содержимого БД + Prisma-схема и сид тестовых данных (продавцы, категории, товары), которые использует проект `marketplace`.

## Запуск

```bash
npm install
./restart-local.sh         # или ./restart-dev.sh / ./restart-prod.sh —
                           # останавливает и заново поднимает postgres +
                           # adminer, создаёт общую сеть kiyim-network
                           # (нужна marketplace/)
npm run db:migrate         # создаёт таблицы
npm run db:seed            # заполняет тестовыми продавцами/товарами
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
npm run db:studio   # Prisma Studio — альтернативный GUI для БД
npm run db:down     # остановить контейнеры
```

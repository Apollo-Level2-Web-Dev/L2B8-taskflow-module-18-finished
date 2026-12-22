# L2B8 Taskflow, Module 18 Finished

Level 2 Batch 8, Mission 4. **Module 18: Drizzle ORM Essentials** এর সব ভিডিও (18-1 থেকে 18-11) শেষে আমাদের Taskflow project যেমন হয়, ঠিক তেমন।

কোড মেলাতে, বা আটকে গেলে নতুন করে শুরু করতে এটা ব্যবহার করুন। Module 19 এই project থেকেই শুরু হয়।

## এতে কী আছে

- Express 5 + TypeScript server, root route
- Drizzle ORM + `pg` driver, `src/db/index.ts` এ database connection
- `src/db/schema/users.ts`: `users` table (id, name, age, email) আর inferred types
- `drizzle.config.ts` আর `drizzle/` ফোল্ডারে প্রথম migration
- Biome (`biome.json`) দিয়ে format ও lint
- এখনো কোনো user API নেই। সেটা Module 19 এ

## Database তৈরি (একবারই)

আপনার PostgreSQL-এ `taskflow` নামে একটা database লাগবে। pgAdmin-এর Query Tool বা `psql` এ চালান:

```sql
CREATE DATABASE taskflow;
```

Neon (free cloud database) ব্যবহার করলে সেখানে একটা project বানিয়ে connection string কপি করুন।

## `.env` ফাইল

`.env.example` কপি করে `.env` বানান, তারপর `DATABASE_URL` এ নিজের password আর database নাম বসান:

```env
DATABASE_URL=postgresql://postgres:আপনার_password@localhost:5432/taskflow
PORT=9000
```

`.env` কখনো GitHub-এ push করবেন না। `.gitignore` এটা আগেই আটকে রাখে।

## চালানোর ধাপ

```bash
git clone https://github.com/Apollo-Level2-Web-Dev/L2B8-taskflow-module-18-finished.git
cd L2B8-taskflow-module-18-finished
cp .env.example .env        # Windows PowerShell-এ: Copy-Item .env.example .env
# .env খুলে DATABASE_URL ঠিক করুন
bun install
bun run db:migrate
bun run dev
```


`bun run db:migrate` এর পর `users` table তৈরি হয়ে যাবে। `bun run db:studio` দিয়ে দেখে নিতে পারেন।

Browser-এ <http://localhost:9000> এ root route এর JSON আসবে।

## Scripts

| Command | কী করে |
|---|---|
| `bun run dev` | Development server চালু করে। file বদলালে নিজে restart হয়। |
| `bun run db:generate` | schema থেকে migration SQL ফাইল বানায়। |
| `bun run db:migrate` | migration গুলো database-এ apply করে (table তৈরি হয়)। |
| `bun run db:studio` | Drizzle Studio খোলে (browser-এ database দেখা ও বদলানো)। |
| `bun run check` | Biome দিয়ে format আর lint যাচাই। |
| `bun run check:write` | Biome যা নিজে ঠিক করতে পারে ঠিক করে দেয়। |
| `bun run lint` | শুধু lint। |
| `bun run format` | পুরো project format করে। |


## ফোল্ডার structure

```
src/
  config/env.ts        .env পড়া ও যাচাই
  db/index.ts          Drizzle connection
  db/schema/users.ts   users table
  app.ts               Express app
  server.ts            server চালু
drizzle/               migration SQL ও snapshot
```

## ভিডিওর সাথে practice file

Async refresher (18-5), Biome (18-4), আর query script (18-11) এর type-along file গুলো এখানে: [L2B8-module-18-practice-files](https://github.com/Apollo-Level2-Web-Dev/L2B8-module-18-practice-files)

## সাধারণ সমস্যা

| যা দেখছেন | কারণ ও সমাধান |
|---|---|
| `DATABASE_URL is missing in .env` | `.env` ফাইল নেই বা `DATABASE_URL` লেখা নেই। `.env.example` থেকে কপি করুন। |
| `password authentication failed for user "postgres"` | `DATABASE_URL`-এ ভুল password। |
| `connect ECONNREFUSED 127.0.0.1:5432` | PostgreSQL চালু নেই, বা port ভুল। Windows-এ `::1:5432` বা `AggregateError [ECONNREFUSED]` ও আসতে পারে, মানে একই কারণ। |
| `database "taskflow" does not exist` | আগে `CREATE DATABASE taskflow;` চালান, বা URL-এর database নাম মেলান। |
| `relation "users" does not exist` | `bun run db:migrate` চালানো হয়নি। |
| `EADDRINUSE` (port already in use) | আগের server এখনো চলছে। সেটা বন্ধ করুন, নাহলে `.env`-এ `PORT` বদলান। |

## পরের ধাপ

Module 19 এ আমরা এই project থেকেই Users REST API বানাব। শুরুর কোড হিসেবে এই repo-ই ব্যবহার হবে।

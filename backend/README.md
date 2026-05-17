# College Backend

Express + TypeScript backend with Prisma, SQLite, JWT authentication, and workout records.

## Setup

1. Open terminal in `backend`
2. Run `npm install`
3. Run `npm run prisma:generate`
4. Run `npm run prisma:push`
5. Run `npm run dev`

## Scripts

- `npm run dev` - run the TypeScript backend with hot reload
- `npm run build` - compile TypeScript to `dist`
- `npm run start` - run compiled JavaScript from `dist`
- `npm run prisma:generate` - generate Prisma client
- `npm run prisma:push` - sync schema to SQLite

## Endpoints

- `POST /auth/register` - register user and return JWT
- `POST /auth/login` - login user and return JWT
- `GET /auth/me` - get authenticated user profile
- `GET /workouts` - list workouts
- `GET /workouts/mine` - list workouts for authenticated user
- `POST /workouts` - create a new workout for authenticated user

## Environment

Create a `.env` file with:

```env
DATABASE_URL="file:./dev.db"
PORT=4000
JWT_SECRET="replace_with_a_secure_secret"
```

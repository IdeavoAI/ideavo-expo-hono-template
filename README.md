# Ideavo Expo + Hono template

A Bun monorepo with an Expo app and a Hono API.

- `apps/mobile`: Expo SDK 58 app, port 4000
- `apps/server`: Hono API, port 3001
- `packages/shared`: Zod schemas and types used by both

## Run it

You need [Bun](https://bun.sh) and Node 22.13+ or 24.3+. The QR code also needs
the tunnel helper:

```bash
npm i -g @expo/ngrok
```

```bash
bun i
cp apps/mobile/.env.example apps/mobile/.env
cp apps/server/.env.example apps/server/.env
```

Then, in two terminals:

```bash
bun run dev:server
bun run dev:mobile   # shows the QR code
```

`bun run dev` starts both in one terminal, without the QR code.

- API check: http://localhost:4000/api/health
- Web preview: http://localhost:4000

## Test on a phone

Scan the QR code with Expo Go. `apps/mobile/metro.config.js` forwards `/api` to the API, so the phone
needs no extra setup.

## Not included yet

Database and login.

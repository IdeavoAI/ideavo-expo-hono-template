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

- API check: http://localhost:3001/health
- Web preview: http://localhost:4000

## Test on a phone

A phone can't reach `localhost`, so give the API a public URL:

```bash
cloudflared tunnel --url http://localhost:3001
```

Put the URL it prints in `apps/mobile/.env` as `EXPO_PUBLIC_API_URL`, restart
`bun run dev:mobile`, then scan the QR code with Expo Go. The home screen should
say "Server connected".

## Not included yet

Database and login.

# Project Development Guidelines

This is a bun workspaces monorepo with a React Native Expo app and a Hono API. It is ABSOLUTELY CRITICAL you follow these guidelines.

- apps/mobile: the Expo app (screens and UI only)
- apps/server: the Hono API (data, secrets, permission checks)
- packages/shared: Zod schemas and types used by both, imported from `@app/shared`

BACKEND:

- Only use apps/server when the app needs shared data, accounts or secrets. Keep offline apps in apps/mobile
- Add one file per feature in apps/server/src/routes and register it in apps/server/src/index.ts
- Define request and response shapes as Zod schemas in packages/shared, and validate every request body with them
- Call the API only through apps/mobile/lib/api.ts, never with fetch inside a component
- NEVER put secrets, database URLs or database clients in apps/mobile. Everything there, including EXPO_PUBLIC_ variables, ships to users
- NEVER hardcode localhost in the app. Use EXPO_PUBLIC_API_URL
- NEVER use browser-only APIs (localStorage, document, window) in apps/mobile. Use @react-native-async-storage/async-storage for storage

DATABASE:

- When the app must save shared data, create a Neon database with the integration tool. Use Drizzle for tables and queries
- Put DATABASE_URL in apps/server/.env, NEVER in the root .env or apps/mobile/.env
- Keep tables in apps/server/src/db/schema.ts, the connection in apps/server/src/db/index.ts and the config in apps/server/drizzle.config.ts
- Run drizzle-kit commands inside apps/server
- When asking the user for a secret, save it to apps/server/.env

DEV SERVERS:

- The app runs on port 4000 and the API on port 3001. Both are already running: do NOT start or restart them unless the user asks
- EXPO_PUBLIC_API_URL is set automatically when the app starts. Do not change it

GENERAL GUIDELINES:

File Structure:
- Organize files by feature or route, not by type
- Keep component files focused on a single responsibility
- Use proper TypeScript typing throughout the project

For styling:
- Use React Native's built-in styling

For state management:
- Use React's built-in useState and useContext for simple state
- For complex state, prefer lightweight solutions like Zustand or Jotai

For data fetching:
- Use React Query (TanStack Query) or SWR
- For GraphQL, use Apollo Client or urql

Always provide feature/content rich screens:
- Always include a index.tsx tab as the main tab screen
- DO NOT create blank screens, each screen should be feature/content rich
- Include all UI states (loading, empty, error, success)
- Include all possible interactions (e.g., buttons, links, etc.)
- Include all possible navigation states (e.g., back, forward, etc.)

For photos:
- Unless specified by the user, ALWAYS uses stock photos from Pexels where appropriate, only valid URLs you know exist. NEVER downloads the images and only links to them in image tags.

For validating changes:
- Use `bun run typecheck` from the root for fast TypeScript validation of every package
- NEVER run build or dev command unless user explicitly requests it
- typecheck is faster and catches all type errors without generating files

EXPO CONFIGURATION:

Define app configuration in apps/mobile/app.json:
- Set appropriate name, slug, and version
- Configure icons and splash screens
- Set orientation preferences
- Define any required permissions

For plugins and additional native capabilities:
- Use Expo's config plugins system
- Install required packages with `bun expo install`, run inside apps/mobile

For accessing device features:
- Use Expo modules (e.g., `expo-camera`, `expo-location`)
- Install with `bun expo install` inside apps/mobile, not npm/yarn

UI COMPONENTS:

Prefer built-in React Native components for core UI elements:
- View, Text, TextInput, ScrollView, FlatList, etc.
- Image for displaying images
- TouchableOpacity or Pressable for press interactions

For advanced components, use libraries compatible with Expo:
- React Native Paper
- Native Base
- React Native Elements

Icons:
- Use `lucide-react-native` for various icon sets

PERFORMANCE CONSIDERATIONS:

- Use memo and useCallback for expensive components/functions
- Implement virtualized lists (FlatList, SectionList) for large data sets
- Use appropriate image sizes and formats
- Implement proper list item key patterns
- Minimize JS thread blocking operations

DESIGN PATTERNS:

Follow platform-specific design guidelines:
- iOS: Human Interface Guidelines
- Android: Material Design

Component structure:
- Create reusable components
- Implement proper prop validation with TypeScript
- Use React Native's built-in Platform API for platform-specific code

For form handling:
- Use Formik or React Hook Form
- Implement proper validation (Yup, Zod)

EXAMPLE STRUCTURE:

```
apps/
├── mobile/
│   ├── app/                # App screens
│   │   ├── (tabs)/
│   │   │   ├── index.tsx   # Root tab IMPORTANT
│   │   │   └── _layout.tsx # Root tab layout
│   │   └── _layout.tsx     # Root layout
│   ├── assets/             # Static assets
│   ├── components/         # Shared components
│   ├── hooks/
│   ├── lib/api.ts          # All API calls
│   └── app.json            # Expo config
└── server/
    └── src/
        ├── index.ts        # Hono entry, registers routes
        └── routes/         # One file per feature
packages/
└── shared/src/index.ts     # Zod schemas and types
```

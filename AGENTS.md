# Project Development Guidelines

This is a bun workspaces monorepo with a React Native Expo app and a Hono API. It is ABSOLUTELY CRITICAL you follow these guidelines.

- apps/mobile: the Expo app (screens and UI only)
- apps/server: the Hono API (data, secrets, permission checks)
- packages/shared: Zod schemas and types used by both, imported from `@app/shared`

BACKEND:

- Only use apps/server when the app needs shared data, accounts or secrets. Keep offline apps in apps/mobile
- Add one file per feature in apps/server/src/routes and register it in apps/server/src/index.ts
- Define request and response shapes as Zod schemas in packages/shared, and validate every request body with them
- Call the API only through apps/mobile/src/lib/api.ts, never with fetch inside a component
- NEVER put secrets, database URLs or database clients in apps/mobile. Everything there, including EXPO_PUBLIC_ variables, ships to users
- Put every API route under `/api`. In development, apps/mobile/metro.config.js forwards `/api` to the API, so NEVER hardcode localhost in the app
- NEVER use browser-only APIs (localStorage, document, window) in apps/mobile. Use @react-native-async-storage/async-storage for storage

DATABASE:

- When the app must save shared data, create a Neon database with the integration tool. Use Drizzle for tables and queries
- Put DATABASE_URL in apps/server/.env, NEVER in the root .env or apps/mobile/.env
- Keep tables in apps/server/src/db/schema.ts, the connection in apps/server/src/db/index.ts and the config in apps/server/drizzle.config.ts
- Run drizzle-kit commands inside apps/server
- When asking the user for a secret, save it to apps/server/.env

DEV SERVERS:

- The app runs on port 4000 and the API on port 3001. Both are already running: do NOT start or restart them unless the user asks

GENERAL GUIDELINES:

File Structure:
- Organize files by feature or route, not by type
- Keep component files focused on a single responsibility
- Use proper TypeScript typing throughout the project

For styling:
- Style with Tailwind classes through `className` (Uniwind, Tailwind 4). Use StyleSheet only for what classes can't do
- Use the theme colors (`bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-border`), NEVER hardcoded ones, so light and dark mode both work
- Give each app its own look by changing the colors in apps/mobile/src/global.css, in both the light and dark blocks
- Join conditional classes with `cn` from `@/lib/utils`

For state management:
- Use React's built-in useState and useContext for simple state
- For complex state, prefer lightweight solutions like Zustand or Jotai

For data fetching:
- Use React Query (TanStack Query) or SWR
- For GraphQL, use Apollo Client or urql

Always provide feature/content rich screens:
- src/app/index.tsx is the first screen. Replace the starter content with the app
- When the app has 2 or more main screens, add bottom tabs: create src/app/(tabs)/_layout.tsx, move src/app/index.tsx to src/app/(tabs)/index.tsx and replace `index` with `(tabs)` in src/app/_layout.tsx
- Give every tab a `Tabs.Screen` with a title and icon in src/app/(tabs)/_layout.tsx. Unlisted tabs don't open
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

ALWAYS use the components in apps/mobile/src/components/ui (React Native Reusables, the shadcn/ui of React Native) before writing your own:
- Accordion, Alert, AlertDialog, Avatar, Badge, Button, Card, Checkbox, Dialog, DropdownMenu, Icon, Input, Label, Popover, Progress, RadioGroup, Select, Separator, Skeleton, Switch, Tabs, Text, Textarea
- Use `Text` from `@/components/ui/text`, not from react-native. Text inside a Button or Badge MUST be wrapped in it
- Edit these files when the design needs it
- Don't add another UI library (React Native Paper, NativeBase, React Native Elements) unless the user asks for it. If they do, check that it works with this Expo version, Expo Go and Uniwind, and match its colors to apps/mobile/src/global.css

Use React Native's own View, ScrollView, FlatList, Image and Pressable for everything else.

Icons:
- Use `lucide-react-native` icons through `Icon`: `<Icon as={Plus} className="size-5" />`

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
│   ├── src/
│   │   ├── app/            # App screens
│   │   │   ├── index.tsx   # First screen IMPORTANT
│   │   │   └── _layout.tsx # Root layout
│   │   ├── components/     # Shared components
│   │   │   └── ui/         # Ready-made UI components
│   │   ├── hooks/
│   │   ├── lib/api.ts      # All API calls
│   │   └── global.css      # Theme colors
│   ├── assets/             # Static assets
│   └── app.json            # Expo config
└── server/
    └── src/
        ├── index.ts        # Hono entry, registers routes
        └── routes/         # One file per feature
packages/
└── shared/src/index.ts     # Zod schemas and types
```

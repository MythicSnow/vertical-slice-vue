# AGENTS.md — Coding Agent Instructions

## Project Overview

This is a **Vue 3** application using **Vertical Slice Architecture**. Each feature is a self-contained vertical slice with strict dependency rules enforced by `dependency-cruiser`.

**Tech stack:** Vue 3 (beta/Vapor), TypeScript, Vite, Pinia, Vue Query (@tanstack/vue-query), Axios, Vue Router 5, Vitest, Playwright.

**Working directory:** All `npm` commands must be run from the `app/` directory.

---

## Architecture Rules (MANDATORY)

The architecture is defined in `app/docs/architecture.md` and enforced via `app/depcruise.config.cjs`. Violations will fail the build. **Every code change must respect these rules.**

### Project Structure

```
src/
├── app/                          # Application shell
│   ├── components/               # App-level components (e.g. header, nav)
│   ├── layouts/                  # Layout components
│   └── router/                   # Route definitions
├── features/                     # Feature modules (vertical slices)
│   └── <feature-name>/
│       ├── pages/                # Orchestration layer (smart components)
│       ├── components/           # Presentation components (dumb/props-only)
│       ├── domain/               # Business logic, Vue Query, data mapping
│       ├── store/                # Pinia state management
│       ├── services/             # API calls (data layer, no business logic)
│       ├── types/                # TypeScript interfaces & types (no logic)
│       ├── composables/          # Reusable Vue composables (self-contained)
│       └── plugins/              # Third-party wrappers
└── shared/                       # Cross-feature shared resources
    ├── components/
    ├── composables/
    ├── plugins/                  # e.g. axios wrapper
    └── stores/                   # Global stores
```

### Dependency Rules

| From (layer)             | May import                                                                                       | Must NOT import                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `app/components`         | `shared/components`, `shared/composables`, npm                                                   | `features`, `services`, `domain`, `store`            |
| `app/layouts`            | `app/components`, `shared/components`, npm                                                       | `features`, `services`, `domain`, `store`            |
| `app/router`             | `app/layouts`, `features/*/pages`, npm                                                           | Everything else                                      |
| `features/*/pages`       | Own `components`, `store`, `domain`, `types`, `shared/stores`, npm                               | `services` directly, other features                  |
| `features/*/components`  | Own `components`, own `composables`, own `types`, `shared/components`, `shared/composables`, npm | `domain`, `store`, `services`, other features        |
| `features/*/domain`      | Own `services`, own `plugins`, own `types`, `shared/plugins`, npm                                | `components`, `pages`, `store`, other features       |
| `features/*/store`       | Own `domain`, npm                                                                                | `services`, `components`, `pages`, other features    |
| `features/*/services`    | Own `types`, `shared/plugins`, npm                                                               | `domain` (no circular deps), `store`, other features |
| `features/*/types`       | npm only                                                                                         | Any `src/` imports                                   |
| `features/*/composables` | npm only                                                                                         | Any `src/` imports                                   |
| `features/*/plugins`     | npm only                                                                                         | Any `src/` imports                                   |
| `shared/plugins`         | npm only                                                                                         | Any `src/` imports                                   |
| `shared/`, `features/`   | (within their rules)                                                                             | `src/app/` (no upward deps)                          |

### Critical Constraints

1. **No cross-feature imports** — Features must never import from another feature. Move shared code to `shared/`.
2. **No circular dependencies** — Especially `services ↔ domain` and `domain ↔ store`.
3. **No upward dependencies** — `shared/` and `features/` must never import from `app/`.
4. **No layer bypassing** — Pages must not call services directly. Components must not access domain or store.

---

## Data Flow

```
Page → Domain (composable) → Service → API
                ↓ (maps DTO → domain model)
Page ← Domain ← Service ← API

Page passes data to Components via props.
Components emit events back to Page.
```

---

## Coding Conventions

### General

- **Language:** TypeScript (strict). All files use `.ts` or `.vue`.
- **Path aliases:** Use `@/` for `src/` (e.g., `import { api } from '@/shared/plugins/axios'`).
- **Vue files:** Use `<script lang="ts" setup>` with Composition API. No Options API.
- **Components are dumb:** Feature components receive all data via props and communicate via emits. No direct store or service access.
- **Domain composables** handle business logic, Vue Query integration, and DTO-to-domain mapping.
- **Services** are pure data providers — no business logic, no filtering, no transformation beyond raw API response handling.
- **Types** files contain only TypeScript interfaces/types with zero logic and zero internal imports.

### Naming

- **Feature folders:** kebab-case (e.g., `user-profile/`)
- **Vue components:** PascalCase files (e.g., `DataView.vue`, `DashboardPage.vue`)
- **Composables:** camelCase with `use` prefix (e.g., `useDashboard.ts`)
- **Services:** kebab-case with `.service.ts` suffix (e.g., `dashboard.service.ts`)
- **Types:** kebab-case with `.types.ts` suffix (e.g., `dashboard.types.ts`)
- **Pages:** PascalCase with `Page` suffix (e.g., `DashboardPage.vue`)

### Vue Query Pattern (Domain Layer)

```typescript
import { useQuery } from "@tanstack/vue-query";
import { someService } from "../services/some.service";
import type { SomeItem } from "../types/some.types";

export function useSomeFeature() {
  const { data, isLoading, isError, error, refetch } = useQuery<SomeItem[]>({
    queryKey: ["some-feature"],
    queryFn: () => someService.getData(),
  });
  return { data, isLoading, isError, error, refetch };
}
```

### Service Pattern

```typescript
import { api } from "@/shared/plugins/axios";
import type { SomeItem } from "../types/some.types";

export const someService = {
  async getData(): Promise<SomeItem[]> {
    return api.get<SomeItem[]>("/api/endpoint");
  },
};
```

### Store Pattern (when needed)

```typescript
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useSomeStore = defineStore("some-store", () => {
  const count = ref(0);
  const doubled = computed(() => count.value * 2);
  function increment() {
    count.value++;
  }
  return { count, doubled, increment };
});
```

---

## Adding a New Feature

1. Create the folder structure under `src/features/<feature-name>/`:
   ```
   pages/
   components/
   domain/
   services/
   types/
   composables/   (if needed)
   store/          (if needed)
   plugins/        (if needed)
   ```
2. Define types in `types/<feature-name>.types.ts`.
3. Implement the service in `services/<feature-name>.service.ts`.
4. Implement business logic in `domain/use<Feature>.ts` using Vue Query.
5. Build dumb components in `components/`.
6. Create the page in `pages/<Feature>Page.vue` — orchestrate domain + components.
7. Register the route in `src/app/router/index.ts` (lazy-loaded import of the page).
8. Run `npm run arch:test` to validate dependency rules.

---

## Validation & Testing

```bash
# Run from app/ directory

# Validate architecture rules (dependency-cruiser)
npm run arch:test

# Unit tests (Vitest)
npm run test:unit

# E2E tests (Playwright)
npm run test:e2e

# Type checking
npm run type-check

# Linting (oxlint + eslint)
npm run lint

# Generate architecture violation report
npm run arch:report
```

**Always run `npm run arch:test` after any structural change.** If it fails, fix the dependency violation before proceeding.

---

## Server

Two mock API servers live under `server/`:

- `server/dashboard-api/` — Dashboard mock data (port 3001)
- `server/test-api/` — Test endpoints (port 3000)

Each has its own `package.json`. Run with `node index.js` from the respective directory.

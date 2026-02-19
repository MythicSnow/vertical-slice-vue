# Vertical Slice Architecture - Vue.js POC

A proof-of-concept implementation of **Vertical Slice Architecture** in a Vue.js application with automated architecture validation.

## 🏗️ What is Vertical Slice Architecture?

Vertical Slice Architecture is an architectural pattern that organizes code by **features** instead of technical layers. Each feature (slice) contains all the code it needs to function independently - from UI components to API calls.

### Traditional Layered Architecture vs. Vertical Slices

**Traditional (Horizontal Layers)**:
```
src/
├── components/      # All components
├── services/        # All services
├── stores/          # All stores
└── types/           # All types
```
- Changes span multiple folders
- High coupling between features
- Merge conflicts across teams

**Vertical Slices**:
```
src/features/
├── dashboard/       # Everything for dashboard
│   ├── components/
│   ├── services/
│   ├── store/
│   └── types/
└── user/           # Everything for user management
    ├── components/
    ├── services/
    ├── store/
    └── types/
```
- Changes stay within one feature folder
- Features are independent and isolated
- Teams can work in parallel without conflicts

### Key Benefits

✅ **Feature Independence** - Each feature is self-contained  
✅ **Scalability** - Easy to add new features without affecting existing ones  
✅ **Team Collaboration** - Multiple teams can work on different features simultaneously  
✅ **Maintainability** - Changes are localized to specific features  
✅ **Testability** - Features can be tested in isolation  
✅ **Automated Validation** - Architecture rules are enforced automatically

## 📁 Project Structure

```
vertical-slice-vue/
├── app/                          # Vue.js Application
│   ├── src/
│   │   ├── app/                 # Application layer
│   │   │   ├── layouts/         # Layout components
│   │   │   └── router/          # Routing configuration
│   │   ├── features/            # Feature slices
│   │   │   └── [feature-name]/
│   │   │       ├── pages/       # Orchestration layer
│   │   │       ├── components/  # UI components
│   │   │       ├── domain/      # Business logic (vue-query)
│   │   │       ├── store/       # State management (Pinia)
│   │   │       ├── services/    # API calls
│   │   │       ├── types/       # Type definitions
│   │   │       ├── composables/ # Reusable logic
│   │   │       └── plugins/     # Third-party wrappers
│   │   └── shared/              # Shared resources
│   ├── docs/                    # Architecture documentation
│   └── depcruise.config.cjs     # Architecture rules
└── server/                       # Backend APIs
    ├── dashboard-api/
    └── test-api/
```

### Layer Responsibilities

| Layer | Purpose | Can Import |
|-------|---------|------------|
| **pages** | Orchestrates feature functionality | components, store, domain, types |
| **components** | Presentation (dumb components) | components, composables, types |
| **domain** | Business logic, vue-query, data mapping | services, plugins, types |
| **store** | State management (Pinia) | domain only |
| **services** | API calls (data layer) | types, shared/plugins |
| **types** | Type definitions | npm packages only |
| **composables** | Reusable logic | npm packages only |
| **plugins** | Third-party wrappers | npm packages only |

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm** or **pnpm**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vertical-slice-vue
   ```

2. **Install frontend dependencies**
   ```bash
   cd app
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd ../server/dashboard-api
   npm install
   
   cd ../test-api
   npm install
   ```

### Running the Application

#### Start Backend APIs

```bash
# Terminal 1 - Dashboard API (port 3001)
cd server/dashboard-api
npm start

# Terminal 2 - Test API (port 3002)
cd server/test-api
npm start
```

#### Start Frontend

```bash
# Terminal 3 - Vue.js Dev Server
cd app
npm run dev
```

The application will be available at `http://localhost:5173`

### Development Scripts

```bash
# Frontend (in app/ directory)
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests
npm run lint         # Lint code
npm run type-check   # TypeScript type checking
```

## 🔒 Testing the Architecture

This project uses **dependency-cruiser** to automatically validate and enforce architecture rules.

### Validate Architecture Rules

```bash
cd app
npm run arch:test
```

This command checks that all dependencies follow the defined rules:
- ✅ No cross-feature imports
- ✅ Correct layer dependencies
- ✅ No circular dependencies
- ✅ No upward dependencies

### Generate Architecture Report

```bash
cd app
npm run arch:report
```

Generates a visual HTML report (`architecture-report.html`) showing:
- Dependency graph
- Rule violations
- Module relationships

### Example Validation Output

```bash
✔ no dependency violations found (93 modules, 139 dependencies cruised)
```

If there are violations:
```bash
error features/feature-cannot-depend-on-another-feature: 
  src/features/dashboard/pages/DashboardPage.vue → 
  src/features/user/components/UserCard.vue

✖ 1 dependency violations (93 modules, 139 dependencies cruised)
```

### Architecture Rules Overview

The following rules are enforced in `depcruise.config.cjs`:

#### ❌ Forbidden Dependencies

1. **No Cross-Feature Imports**
   ```typescript
   // ❌ BAD - Features cannot import from other features
   import { UserCard } from '@/features/user/components/UserCard.vue';
   
   // ✅ GOOD - Use shared components
   import { UserCard } from '@/shared/components/UserCard.vue';
   ```

2. **Pages Layer Restrictions**
   ```typescript
   // ❌ BAD - Pages cannot directly use services
   import { dashboardService } from '../services/dashboard.service';
   
   // ✅ GOOD - Pages use domain layer
   import { useDashboard } from '../domain/useDashboard';
   ```

3. **Store Must Use Domain**
   ```typescript
   // ❌ BAD - Store calling services directly
   import { dashboardService } from '../services/dashboard.service';
   
   // ✅ GOOD - Store using domain layer
   import { useDashboard } from '../domain/useDashboard';
   ```

4. **Services Cannot Depend on Domain**
   ```typescript
   // ❌ BAD - Circular dependency
   import { useDashboard } from '../domain/useDashboard';
   
   // ✅ GOOD - Services are pure data providers
   // No domain imports needed
   ```

5. **Types Must Be Independent**
   ```typescript
   // ❌ BAD - Types importing internal code
   import { DashboardService } from '../services/dashboard.service';
   
   // ✅ GOOD - Types are pure definitions
   export interface DashboardData {
     id: string;
     value: number;
   }
   ```

### CI/CD Integration

Add architecture validation to your CI pipeline:

```yaml
# .github/workflows/ci.yml
- name: Validate Architecture
  run: |
    cd app
    npm run arch:test
```

This ensures that:
- All pull requests follow architecture rules
- No architectural violations are merged
- Code quality is maintained automatically

## 📚 Documentation

Comprehensive architecture documentation is available at:
- **[app/docs/architecture.md](app/docs/architecture.md)** - Full architecture guide

The documentation includes:
- Detailed layer descriptions
- Dependency rules explanation
- Data flow diagrams
- Best practices
- Code examples (good vs. bad)
- Migration guide

## 🎯 Key Principles

### 1. Feature Independence
Each feature is a complete vertical slice with all necessary layers. Features cannot depend on each other.

### 2. Domain as Business Layer
The domain layer contains all business logic and uses vue-query for data management and caching.

### 3. Dumb Components
Components are presentational only - they receive data via props and emit events.

### 4. Services as Data Providers
Services handle API calls without business logic. All business logic lives in the domain layer.

### 5. Unidirectional Data Flow
```
Pages → Domain → Services → API
  ↓       ↓
Components  Store
```

## 🧪 Testing Strategy

```bash
# Unit tests (Vitest)
npm run test

# E2E tests (Playwright)
npm run test:e2e

# Architecture validation
npm run arch:test

# All checks
npm run test && npm run arch:test
```

## 🛠️ Adding a New Feature

1. **Create feature structure**
   ```bash
   mkdir -p src/features/my-feature/{pages,components,domain,services,types,store}
   ```

2. **Implement layers** (following dependency rules)
   - Start with types
   - Implement services
   - Add domain logic
   - Create components
   - Build pages
   - Add route

3. **Validate architecture**
   ```bash
   npm run arch:test
   ```

4. **Run tests**
   ```bash
   npm run test
   ```

## 🤝 Contributing

1. Follow the vertical slice architecture
2. Ensure `npm run arch:test` passes
3. Add tests for new features
4. Update documentation if needed

## 📄 License

See [LICENSE](LICENSE) file for details.

---

**Built with**: Vue 3, TypeScript, Pinia, Vue Query, Vite, Vitest, Playwright, dependency-cruiser

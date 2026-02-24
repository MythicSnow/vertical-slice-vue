# Architektur-Dokumentation

## Übersicht

Diese Anwendung folgt dem **Vertical Slice Architecture** Prinzip mit strikten Dependency-Regeln, die durch `dependency-cruiser` automatisch validiert werden.

## Architektur-Prinzipien

### 1. Vertical Slice Architecture

Jedes Feature ist eine in sich geschlossene vertikale Scheibe, die alle notwendigen Schichten enthält:
- **Unabhängigkeit**: Features sind voneinander isoliert
- **Kohäsion**: Zusammengehörige Funktionalität bleibt zusammen
- **Skalierbarkeit**: Neue Features können unabhängig hinzugefügt werden

### 2. Strikte Schichtenarchitektur

Jede Schicht hat eine klar definierte Verantwortung und darf nur auf bestimmte andere Schichten zugreifen.

## Projektstruktur

```
src/
├── app/                    # Anwendungsebene
│   ├── components/        # App-Level-Komponenten (z.B. Header, Navigation)
│   ├── layouts/           # Layout-Komponenten
│   └── router/            # Routing-Konfiguration
├── features/              # Feature-Module (Vertical Slices)
│   └── [feature-name]/
│       ├── pages/         # Orchestrierungsebene
│       ├── components/    # UI-Komponenten (dumm)
│       ├── domain/        # Business-Logik
│       ├── store/         # State Management
│       ├── services/      # API-Aufrufe (Datenschicht)
│       ├── types/         # Typdefinitionen der Daten
│       ├── composables/   # Wiederverwendbare Logik
│       └── plugins/       # Third-Party Wrapper
└── shared/                # Geteilte Ressourcen
    ├── components/
    ├── composables/
    ├── plugins/
    └── stores/
```

## Schichten-Beschreibung

### App-Ebene (`src/app/`)

Die oberste Anwendungsebene orchestriert die gesamte Anwendung.

#### `components/`
- **Verantwortung**: App-Level-Komponenten wie Header, Navigation, Footer
- **Darf verwenden**:
  - ✅ Shared Components (`src/shared/components`)
  - ✅ Shared Composables (`src/shared/composables`)
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Features
  - ❌ Domain, Store, Services

#### `router/`
- **Verantwortung**: Routing-Konfiguration und Navigation
- **Darf verwenden**: 
  - ✅ Layouts (`src/app/layouts`)
  - ✅ Feature Pages (`src/features/*/pages`)
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Andere App-Schichten
  - ❌ Feature-interne Komponenten

#### `layouts/`
- **Verantwortung**: Wiederverwendbare Layout-Strukturen
- **Darf verwenden**:
  - ✅ App Components (`src/app/components`)
  - ✅ Shared Components
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Features direkt
  - ❌ Domain, Store, Services

---

### Feature-Ebene (`src/features/[feature-name]/`)

Jedes Feature ist eine unabhängige vertikale Scheibe mit eigenen Schichten.

#### `pages/` - Orchestrierungsebene
- **Verantwortung**: 
  - Orchestrierung der Feature-Funktionalität
  - Komposition von Components
  - Anbindung an Domain und Store
- **Darf verwenden**:
  - ✅ Feature Components (`components/`)
  - ✅ Feature Store (`store/`)
  - ✅ Feature Domain (`domain/`)
  - ✅ Feature Types (`types/`)
  - ✅ Shared Store
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Services direkt
  - ❌ Andere Features

**Beispiel:**
```typescript
// ✅ Gut
import DashboardView from '../components/DashboardView.vue';
import { useDashboard } from '../domain/useDashboard';

// ❌ Schlecht
import { dashboardService } from '../services/dashboard.service';
```

#### `components/` - UI-Komponenten (Dumme Komponenten)
- **Verantwortung**: 
  - Präsentations-Logik
  - UI-Rendering ohne Business-Logik
- **Darf verwenden**:
  - ✅ Lokale Feature Components
  - ✅ Lokale Feature Composables
  - ✅ Feature Types
  - ✅ Shared Components
  - ✅ Shared Composables
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Domain
  - ❌ Store
  - ❌ Services
  - ❌ Andere Features

**Prinzip**: Components sind "dumm" und erhalten alle Daten via Props.

#### `domain/` - Business-Logik-Schicht
- **Verantwortung**: 
  - Kerngeschäftslogik
  - Daten-Orchestrierung
  - Vue Query Integration
  - Data Mapping (DTO → Domain Model)
- **Darf verwenden**:
  - ✅ Feature Services
  - ✅ Feature Plugins
  - ✅ Feature Types
  - ✅ Shared Plugins
  - ✅ NPM-Pakete (vue-query, etc.)
- **Darf NICHT verwenden**:
  - ❌ Components
  - ❌ Pages
  - ❌ Store
  - ❌ Andere Features

**Beispiel:**
```typescript
// domain/useDashboard.ts
import { useQuery } from '@tanstack/vue-query';
import { dashboardService } from '../services/dashboard.service';
import type { DashboardData } from '../types/dashboard.types';

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await dashboardService.fetchData();
      // Data Mapping
      return mapToDomain(response);
    }
  });
}
```

#### `store/` - State Management
- **Verantwortung**: 
  - Zustandsverwaltung (Pinia)
  - State-Synchronisation
- **Darf verwenden**:
  - ✅ Feature Domain (als einzige Abhängigkeit!)
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Services direkt
  - ❌ Components
  - ❌ Pages
  - ❌ Andere Features

**Prinzip**: Store nutzt Domain-Layer für Geschäftslogik.

```typescript
// store/dashboard.store.ts
import { defineStore } from 'pinia';
import { useDashboard } from '../domain/useDashboard';

export const useDashboardStore = defineStore('dashboard', () => {
  const { data, isLoading } = useDashboard();
  return { data, isLoading };
});
```

#### `services/` - Datenschicht (API-Aufrufe)
- **Verantwortung**: 
  - HTTP-Requests
  - API-Kommunikation
  - Rohe Daten-Transformation
- **Darf verwenden**:
  - ✅ Feature Types
  - ✅ Shared Plugins (axios)
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Domain (keine zirkulären Dependencies!)
  - ❌ Store
  - ❌ Components
  - ❌ Andere Features

**Prinzip**: Services sind reine Daten-Provider ohne Business-Logik.

```typescript
// services/dashboard.service.ts
import axios from '@/shared/plugins/axios';
import type { DashboardApiResponse } from '../types/dashboard.types';

export const dashboardService = {
  async fetchData(): Promise<DashboardApiResponse> {
    const { data } = await axios.get('/api/dashboard');
    return data;
  }
};
```

#### `types/` - Typdefinitionen
- **Verantwortung**: 
  - TypeScript-Interfaces und Types
  - DTO-Definitionen
  - Domain-Model-Definitionen
- **Darf verwenden**:
  - ✅ NPM-Pakete (nur Type-Imports)
- **Darf NICHT verwenden**:
  - ❌ Jegliche interne src-Importe
  - ❌ Andere Features

**Prinzip**: Types sind reine Typdefinitionen ohne Logik oder Abhängigkeiten.

```typescript
// types/dashboard.types.ts
export interface DashboardApiResponse {
  id: string;
  rawData: unknown;
}

export interface DashboardData {
  id: string;
  processedData: string;
}
```

#### `composables/` - Wiederverwendbare Logik
- **Verantwortung**: 
  - Generische, wiederverwendbare Vue-Composables
  - Feature-spezifische Helfer
- **Darf verwenden**:
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Jegliche interne src-Importe
  - ❌ Andere Features

**Prinzip**: Composables sind in sich geschlossen und ohne interne Abhängigkeiten.

#### `plugins/` - Third-Party Wrapper
- **Verantwortung**: 
  - Wrapper für externe Bibliotheken
  - Feature-spezifische Plugin-Konfigurationen
- **Darf verwenden**:
  - ✅ NPM-Pakete
- **Darf NICHT verwenden**:
  - ❌ Jegliche interne src-Importe
  - ❌ Andere Features

---

### Shared-Ebene (`src/shared/`)

Wiederverwendbare Ressourcen, die von mehreren Features genutzt werden können.

#### `plugins/`
- **Verantwortung**: Global verwendbare Third-Party Wrapper (z.B. axios)
- **Darf verwenden**: Nur NPM-Pakete
- **Darf NICHT verwenden**: Interne src-Importe

#### `stores/`
- **Verantwortung**: Globaler Application State

#### `components/` & `composables/`
- **Verantwortung**: Wiederverwendbare UI-Komponenten und Logik

---

## Dependency-Regeln

### ✅ Erlaubte Abhängigkeiten

```
pages → components, store, domain, types
components → components, composables, types (lokal & shared)
store → domain
domain → services, plugins, types
services → types, shared/plugins
types → (keine internen Abhängigkeiten)
composables → (keine internen Abhängigkeiten)
plugins → (keine internen Abhängigkeiten)
```

### ❌ Verbotene Abhängigkeiten

1. **Cross-Feature Dependencies**
   - Features dürfen NIEMALS andere Features importieren
   - Shared-Code für Wiederverwendung nutzen

2. **Zirkuläre Dependencies**
   - Services → Domain ❌
   - Domain → Store ❌
   - Store → Services direkt ❌

3. **Upward Dependencies**
   - Features/Shared → App ❌
   - Services → Domain ❌

4. **Bypass der Schichten**
   - Pages → Services direkt ❌
   - Components → Domain ❌
   - Components → Store ❌

---

## Datenfluss

### Typischer Request-Flow

```
┌─────────┐
│  Page   │  ← Orchestriert die Feature-Logik
└────┬────┘
     │
     ↓
┌─────────┐
│ Domain  │  ← Business-Logik, vue-query, Data Mapping
└────┬────┘
     │
     ↓
┌─────────┐
│ Service │  ← API-Aufrufe, Rohdaten
└────┬────┘
     │
     ↓
┌─────────┐
│   API   │
└─────────┘
```

### Detaillierter Ablauf

1. **Page** benötigt Daten
2. **Page** ruft **Domain**-Composable auf (z.B. `useDashboard()`)
3. **Domain** nutzt **Service** für API-Aufruf
4. **Service** führt HTTP-Request aus
5. **Service** gibt Raw-DTO zurück
6. **Domain** mappt DTO zu Domain-Model
7. **Domain** gibt aufbereitete Daten an **Page**
8. **Page** gibt Daten via Props an **Components**
9. **Components** rendern UI

### State Management Flow

```
┌─────────┐
│  Page   │
└────┬────┘
     │
     ↓
┌─────────┐
│  Store  │  ← Nutzt Domain für Business-Logik
└────┬────┘
     │
     ↓
┌─────────┐
│ Domain  │  ← Business-Logik
└────┬────┘
     │
     ↓
┌─────────┐
│ Service │
└─────────┘
```

---

## Best Practices

### 1. Feature-Organisation
- **Ein Feature = Ein Ordner** mit allen notwendigen Schichten
- Neue Features können vollständig unabhängig entwickelt werden
- Bei gemeinsamen Anforderungen: Code nach `shared/` verschieben

### 2. Domain-Layer als Herzstück
- Gesamte Business-Logik im Domain-Layer
- Vue Query für Caching und State-Synchronisation
- Data Mapping von API-DTOs zu Domain-Models

### 3. Dumme Components
- Components erhalten Daten nur via Props
- Keine direkten API-Aufrufe oder Store-Zugriffe in Components
- Event-Emitter für User-Interaktionen

### 4. Services als Daten-Provider
- Keinerlei Business-Logik in Services
- Reine Daten-Transformation (z.B. JSON zu DTO)
- Services kennen keine Domain-Konzepte

### 5. Types als Single Source of Truth
- Alle Typen zentral im `types/`-Ordner
- DTOs für API-Responses
- Domain-Models für Business-Logik
- Keine Abhängigkeiten in Type-Dateien

---

## Validierung

Die Architektur-Regeln werden automatisch durch `dependency-cruiser` validiert:

```bash
# Architektur-Regeln prüfen
npm run arch:test

# Visualisierung generieren
npm run arch:report
```

Bei Regel-Verstößen schlägt der Build fehl:
- ❌ Cross-Feature Imports
- ❌ Falsche Schichten-Abhängigkeiten
- ❌ Zirkuläre Dependencies

---

## Migration und Refactoring

### Neues Feature hinzufügen

1. Ordnerstruktur erstellen:
```
src/features/my-feature/
├── pages/
├── components/
├── domain/
├── services/
├── types/
└── composables/
```

2. Route in `src/app/router/` registrieren
3. Architektur-Test ausführen: `npm run arch:test`

### Bestehenden Code migrieren

1. **Identifiziere Abhängigkeiten**: Was importiert das Feature?
2. **Verschiebe Shared-Code**: Gemeinsam genutzte Komponenten → `shared/`
3. **Trenne Schichten**: Business-Logik → `domain/`, API → `services/`
4. **Validiere**: `npm run arch:test`

---

## Vorteile dieser Architektur

### ✅ Wartbarkeit
- Klare Trennung der Verantwortlichkeiten
- Leicht zu verstehen durch konsistente Struktur
- Änderungen bleiben lokal begrenzt

### ✅ Testbarkeit
- Isolierte Schichten können einzeln getestet werden
- Services und Domain-Layer ohne UI testbar
- Mock-freundliche Abhängigkeiten

### ✅ Skalierbarkeit
- Teams können parallel an verschiedenen Features arbeiten
- Keine Merge-Konflikte durch Feature-Isolation
- Einfaches Hinzufügen neuer Features

### ✅ Qualitätssicherung
- Automatische Validierung der Architektur-Regeln
- Verhindert Architektur-Erosion
- CI/CD Integration möglich

---

## Häufige Fehler vermeiden

### ❌ Cross-Feature Imports
```typescript
// ❌ Schlecht
import { useAuth } from '@/features/auth/domain/useAuth';

// ✅ Gut: Shared-Code nutzen
import { useAuth } from '@/shared/composables/useAuth';
```

### ❌ Services in Components
```typescript
// ❌ Schlecht
import { dashboardService } from '../services/dashboard.service';

// ✅ Gut: Domain-Layer nutzen
import { useDashboard } from '../domain/useDashboard';
```

### ❌ Business-Logik in Services
```typescript
// ❌ Schlecht (Service mit Business-Logik)
export const userService = {
  async getActiveUsers() {
    const users = await api.get('/users');
    return users.filter(u => u.isActive); // ← Business-Logik!
  }
};

// ✅ Gut (Service als Daten-Provider)
export const userService = {
  async getUsers() {
    return await api.get('/users');
  }
};

// ✅ Business-Logik im Domain-Layer
export function useActiveUsers() {
  const { data: users } = useQuery({
    queryKey: ['users'],
    queryFn: userService.getUsers
  });
  
  return computed(() => 
    users.value?.filter(u => u.isActive) ?? []
  );
}
```

---

## Weiterführende Ressourcen

- [Vertical Slice Architecture](https://www.jimmybogard.com/vertical-slice-architecture/)
- [Vue Query Dokumentation](https://tanstack.com/query/latest/docs/vue/overview)
- [Dependency Cruiser](https://github.com/sverweij/dependency-cruiser)
- [Clean Architecture Principles](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

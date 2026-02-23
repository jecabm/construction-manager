# Construction Manager — Documentación Paso a Paso

## Índice

1. [Visión General del Proyecto](#1-visión-general-del-proyecto)
2. [Estructura de Carpetas](#2-estructura-de-carpetas)
3. [Paso 1 — Constantes y Design Tokens](#3-paso-1--constantes-y-design-tokens)
4. [Paso 2 — Interfaces y Tipado](#4-paso-2--interfaces-y-tipado)
5. [Paso 3 — Capa API (Backend Simulado)](#5-paso-3--capa-api-backend-simulado)
6. [Paso 4 — Redux Store (Configuración Central)](#6-paso-4--redux-store-configuración-central)
7. [Paso 5 — Project Slice (Estado de Proyectos)](#7-paso-5--project-slice-estado-de-proyectos)
8. [Paso 6 — Redux Saga (Efectos Secundarios)](#8-paso-6--redux-saga-efectos-secundarios)
9. [Paso 7 — Selectores Memoizados](#9-paso-7--selectores-memoizados)
10. [Paso 8 — UI Slice (Estado de Interfaz)](#10-paso-8--ui-slice-estado-de-interfaz)
11. [Paso 9 — Hooks Tipados](#11-paso-9--hooks-tipados)
12. [Paso 10 — Componentes Reutilizables](#12-paso-10--componentes-reutilizables)
13. [Paso 11 — Navegación](#13-paso-11--navegación)
14. [Paso 12 — Pantallas (Screens)](#14-paso-12--pantallas-screens)
15. [Paso 13 — Punto de Entrada (App.tsx)](#15-paso-13--punto-de-entrada-apptsx)
16. [Flujo Completo: Crear un Proyecto](#16-flujo-completo-crear-un-proyecto)
17. [Diagrama de Flujo Redux + Saga](#17-diagrama-de-flujo-redux--saga)
18. [Problemas Resueltos (Fabric / New Architecture)](#18-problemas-resueltos-fabric--new-architecture)

---

## 1. Visión General del Proyecto

Esta es una aplicación móvil de gestión de proyectos de construcción desarrollada con:

| Tecnología                     | Propósito                                    |
| ------------------------------ | -------------------------------------------- |
| **React Native + Expo SDK 54** | Framework móvil multiplataforma              |
| **TypeScript (.tsx)**          | Tipado estático                              |
| **Redux Toolkit**              | Manejo de estado global                      |
| **Redux Saga**                 | Manejo de efectos secundarios (llamadas API) |
| **React Navigation 7**         | Navegación entre pantallas                   |
| **Principios SOLID**           | Arquitectura limpia y mantenible             |

---

## 2. Estructura de Carpetas

```
src/
├── constants/         → Tokens de diseño (colores, fuentes, espaciado, enums)
├── interfaces/        → Tipos TypeScript (IProject, ITask, ITeamMember)
├── api/               → Capa de servicio (simulación de backend)
│   └── services/      → projectService.ts (datos mock)
├── store/             → ★ REDUX + SAGA ★
│   ├── index.ts       → Configuración del store
│   ├── rootReducer.ts → Combina todos los reducers
│   ├── rootSaga.ts    → Combina todas las sagas
│   └── slices/
│       ├── project/   → Slice + Saga + Selectors de proyectos
│       └── ui/        → Slice de estado de interfaz
├── components/
│   ├── common/        → Componentes reutilizables (Button, Card, Input, etc.)
│   ├── project/       → Componentes específicos de proyectos
│   └── layout/        → Contenedores de pantalla
├── screens/           → Pantallas completas (Projects, Calendar, etc.)
├── navigation/        → Configuración de React Navigation
├── hooks/             → Hooks personalizados (useAppDispatch, useAppSelector)
├── utils/             → Funciones auxiliares (formatters, validators)
└── styles/            → Estilos globales y tema
```

---

## 3. Paso 1 — Constantes y Design Tokens

**Archivos:** `src/constants/colors.ts`, `fonts.ts`, `spacing.ts`, `projectStatus.ts`

Se crearon tokens de diseño como **fuente única de verdad** para toda la app:

```typescript
// colors.ts — Paleta completa
export const Colors = {
  primary: "#E8712A", // Naranja principal
  secondary: "#1B3A5C", // Azul marino
  background: "#F7F5F2", // Fondo beige claro
  // ... 40+ colores
} as const;

// spacing.ts — Sistema de cuadrícula de 4 puntos
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

// projectStatus.ts — Enums del dominio
export enum ProjectStatus {
  DRAFT,
  OPEN,
  IN_PROGRESS,
  COMPLETED,
}
export enum RateType {
  HOURLY,
  DAILY,
  FIXED,
}
```

**¿Por qué?** Cualquier cambio de diseño se hace en UN solo lugar y se propaga a toda la app.

---

## 4. Paso 2 — Interfaces y Tipado

**Archivo:** `src/interfaces/IProject.ts`

Se definieron los contratos de datos que usa toda la aplicación:

```typescript
export interface IProject {
  id: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: ProjectStatus;
  trades: ITradeRequirement[];
  progress: number; // 0-100
  createdAt: string;
  updatedAt: string;
}

export interface ITradeRequirement {
  id: string;
  trade: string; // "Electrician", "Plumber", etc.
  headcount: number;
  minRate: number;
  rateType: RateType;
}

export interface ICreateProjectRequest {
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  trades: IAddTradePayload[];
}
```

**Principio SOLID aplicado:** _Interface Segregation_ — cada interfaz tiene solo lo necesario.

---

## 5. Paso 3 — Capa API (Backend Simulado)

**Archivo:** `src/api/services/projectService.ts`

Se creó un servicio que simula un backend con `delay()` (latencia artificial):

```typescript
export const projectService = {
  async getAll(): Promise<IProject[]> {
    await delay(500); // Simula latencia de red
    return [...mockStore];
  },
  async create(request: ICreateProjectRequest): Promise<IProject> {
    await delay(600);
    const newProject = { id: String(nextId++), ...request, status: "DRAFT" };
    mockStore.unshift(newProject);
    return newProject;
  },
  async updateStatus(id, status): Promise<void> {
    /* ... */
  },
  async remove(id): Promise<void> {
    /* ... */
  },
};
```

**Principio SOLID aplicado:** _Dependency Inversion_ — las Sagas dependen de esta interfaz abstracta, no de fetch/axios directamente. Para conectar un backend real, solo se reemplaza la implementación interna de cada método.

---

## 6. Paso 4 — Redux Store (Configuración Central) ★

**Archivo:** `src/store/index.ts`

Este es el **corazón** de la aplicación. Aquí se conecta Redux Toolkit con Redux Saga:

```typescript
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootReducer from "./rootReducer";
import rootSaga from "./rootSaga";

// 1. Crear el middleware de Saga
const sagaMiddleware = createSagaMiddleware();

// 2. Configurar el store con Redux Toolkit
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false, // ← Desactivamos Thunk (usamos Saga en su lugar)
      serializableCheck: false, // ← Evita warnings con objetos no serializables
    }).concat(sagaMiddleware), // ← Añadimos Saga al pipeline de middleware
});

// 3. Ejecutar la saga raíz DESPUÉS de crear el store
sagaMiddleware.run(rootSaga);

// 4. Exportar tipos para hooks tipados
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
```

### ¿Qué hace cada línea?

| Línea                          | Qué hace                                                    |
| ------------------------------ | ----------------------------------------------------------- |
| `createSagaMiddleware()`       | Crea una instancia del middleware que interceptará acciones |
| `thunk: false`                 | Desactiva Redux Thunk ya que usamos Saga para async         |
| `.concat(sagaMiddleware)`      | Inserta Saga en la cadena de middleware de Redux            |
| `sagaMiddleware.run(rootSaga)` | Inicia todos los "watchers" de Saga (escuchan acciones)     |
| `RootState`                    | Tipo global del estado — usado por `useSelector`            |
| `AppDispatch`                  | Tipo del dispatch — usado por `useDispatch`                 |

---

## 7. Paso 5 — Project Slice (Estado de Proyectos) ★

**Archivo:** `src/store/slices/project/projectSlice.ts`

Un "slice" es una porción del estado global. Aquí definimos el **estado**, las **acciones** y los **reducers** del módulo de proyectos:

```typescript
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Estado inicial
const initialState: ProjectState = {
  projects: [], // Lista de proyectos
  selectedProjectId: null, // Proyecto seleccionado
  activeFilter: "ALL", // Filtro activo (ALL, DRAFT, OPEN, etc.)
  isLoading: false, // Indicador de carga
  error: null, // Mensaje de error
  monthlyTarget: 5, // Meta mensual de proyectos
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    // ──── ACCIONES TRIGGER (las escucha la Saga) ────
    fetchProjectsRequest(state) {
      state.isLoading = true; // Muestra spinner
      state.error = null;
    },
    createProjectRequest(state, _action: PayloadAction<{ request: any }>) {
      state.isLoading = true;
    },
    deleteProjectRequest(state, _action) {
      state.isLoading = true;
    },
    updateProjectStatusRequest(state, _action) {
      state.isLoading = true;
    },

    // ──── ACCIONES SUCCESS (las dispara la Saga tras éxito) ────
    fetchProjectsSuccess(state, action: PayloadAction<IProject[]>) {
      state.projects = action.payload; // Guarda los proyectos
      state.isLoading = false; // Oculta spinner
    },
    createProjectSuccess(state, action: PayloadAction<IProject>) {
      state.projects.unshift(action.payload); // Agrega al inicio
      state.isLoading = false;
    },
    deleteProjectSuccess(state, action: PayloadAction<string>) {
      state.projects = state.projects.filter((p) => p.id !== action.payload);
      state.isLoading = false;
    },

    // ──── ACCIÓN FAILURE (la dispara la Saga tras error) ────
    projectFailure(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload; // Guarda mensaje de error
    },

    // ──── ACCIONES LOCALES (NO pasan por Saga) ────
    setActiveFilter(state, action: PayloadAction<ProjectStatus | "ALL">) {
      state.activeFilter = action.payload;
    },
  },
});

export const projectActions = projectSlice.actions; // Exporta action creators
export default projectSlice.reducer; // Exporta el reducer
```

### Patrón Request / Success / Failure

Cada operación asíncrona sigue este patrón de 3 acciones:

```
fetchProjectsRequest  →  [Saga intercepta]  →  fetchProjectsSuccess
                                              →  projectFailure
```

- **Request**: El componente la dispara → activa `isLoading`
- **Success**: La Saga la dispara tras recibir datos → guarda en el estado
- **Failure**: La Saga la dispara si hay error → guarda el mensaje

---

## 8. Paso 6 — Redux Saga (Efectos Secundarios) ★★

**Archivo:** `src/store/slices/project/projectSaga.ts`

Las Sagas son **funciones generadoras** (`function*`) que manejan la lógica asíncrona. Actúan como "escuchadores" de acciones Redux:

```typescript
import { call, put, takeLatest } from "redux-saga/effects";
import { projectActions } from "./projectSlice";
import { projectService } from "../../../api/services/projectService";

// ── SAGA: Buscar todos los proyectos ──
function* fetchProjectsSaga() {
  try {
    // `call` ejecuta la función async y ESPERA su resultado
    const projects: IProject[] = yield call(projectService.getAll);

    // `put` dispara una acción Redux (equivalente a dispatch)
    yield put(projectActions.fetchProjectsSuccess(projects));
  } catch (error: any) {
    yield put(projectActions.projectFailure(error.message ?? "Error"));
  }
}

// ── SAGA: Crear un proyecto nuevo ──
function* createProjectSaga(
  action: PayloadAction<{ request: ICreateProjectRequest }>,
) {
  try {
    const newProject: IProject = yield call(
      projectService.create,
      action.payload.request,
    );
    yield put(projectActions.createProjectSuccess(newProject));
  } catch (error: any) {
    yield put(projectActions.projectFailure(error.message));
  }
}

// ── SAGA: Eliminar proyecto ──
function* deleteProjectSaga(action) {
  /* ... similar ... */
}

// ── SAGA: Actualizar estado del proyecto ──
function* updateProjectStatusSaga(action) {
  /* ... similar ... */
}

// ══════════════════════════════════════════
// ── WATCHER: Escucha acciones y lanza sagas ──
// ══════════════════════════════════════════
export default function* projectSaga() {
  yield takeLatest(projectActions.fetchProjectsRequest.type, fetchProjectsSaga);
  yield takeLatest(projectActions.createProjectRequest.type, createProjectSaga);
  yield takeLatest(projectActions.deleteProjectRequest.type, deleteProjectSaga);
  yield takeLatest(
    projectActions.updateProjectStatusRequest.type,
    updateProjectStatusSaga,
  );
}
```

### Conceptos clave de Redux Saga:

| Efecto                   | Qué hace                                                                                            | Ejemplo                            |
| ------------------------ | --------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `call(fn, args)`         | Llama una función y **espera** su resultado                                                         | `yield call(api.getAll)`           |
| `put(action)`            | Dispara una acción Redux (como `dispatch`)                                                          | `yield put(actions.success(data))` |
| `takeLatest(type, saga)` | Escucha una acción y ejecuta la saga. Si se dispara otra antes de terminar, **cancela** la anterior | Evita llamadas duplicadas          |
| `takeEvery(type, saga)`  | Igual que takeLatest pero **no cancela** — ejecuta todas en paralelo                                | Para operaciones independientes    |
| `all([...])`             | Ejecuta múltiples sagas en paralelo                                                                 | En `rootSaga`                      |
| `fork(saga)`             | Inicia una saga sin bloquear                                                                        | En `rootSaga`                      |

### Root Saga — Combina todas las Sagas

**Archivo:** `src/store/rootSaga.ts`

```typescript
import { all, fork } from "redux-saga/effects";
import { projectSaga } from "./slices/project";

export default function* rootSaga() {
  yield all([
    fork(projectSaga), // Inicia el watcher de proyectos
    // fork(taskSaga),    ← Aquí irían futuras sagas
    // fork(authSaga),
  ]);
}
```

`all` + `fork` inicia todas las sagas en paralelo sin bloqueo.

---

## 9. Paso 7 — Selectores Memoizados

**Archivo:** `src/store/slices/project/projectSelectors.ts`

Los selectores extraen datos del estado. Usamos `createSelector` de RTK para **memoización** (evitar re-renders innecesarios):

```typescript
import { createSelector } from "@reduxjs/toolkit";

// Selector simple (sin memoización)
export const selectAllProjects = (state: RootState) => state.project.projects;
export const selectActiveFilter = (state: RootState) =>
  state.project.activeFilter;

// Selector MEMOIZADO — solo recalcula cuando cambian projects o activeFilter
export const selectFilteredProjects = createSelector(
  [
    (state: RootState) => state.project.projects,
    (state: RootState) => state.project.activeFilter,
  ],
  (projects, activeFilter) => {
    if (activeFilter === "ALL") return projects;
    return projects.filter((p) => p.status === activeFilter);
  },
);

// Selector MEMOIZADO — calcula velocidad mensual
export const selectMonthlyVelocity = createSelector(
  [
    (state: RootState) => state.project.projects,
    (state: RootState) => state.project.monthlyTarget,
  ],
  (projects, monthlyTarget) => {
    const now = new Date();
    const count = projects.filter((p) => {
      const created = new Date(p.createdAt);
      return (
        created.getMonth() === now.getMonth() &&
        created.getFullYear() === now.getFullYear()
      );
    }).length;
    return { current: count, target: monthlyTarget };
  },
);
```

**¿Por qué memoización?** Sin ella, cada re-render crea un nuevo array/objeto → React piensa que cambió → re-renderiza innecesariamente.

---

## 10. Paso 8 — UI Slice (Estado de Interfaz)

**Archivo:** `src/store/slices/ui/uiSlice.ts`

Slice separado para estado de UI que no necesita Saga:

```typescript
const uiSlice = createSlice({
  name: "ui",
  initialState: {
    isCreateProjectModalVisible: false,
    createProjectStep: 1, // Paso del formulario multi-step
  },
  reducers: {
    setCreateProjectModalVisible(state, action: PayloadAction<boolean>) {
      state.isCreateProjectModalVisible = action.payload;
      if (!action.payload) state.createProjectStep = 1; // Reset al cerrar
    },
    setCreateProjectStep(state, action: PayloadAction<number>) {
      state.createProjectStep = action.payload;
    },
  },
});
```

**Principio SOLID:** _Single Responsibility_ — el estado de UI está separado del estado de datos.

---

## 11. Paso 9 — Hooks Tipados

**Archivo:** `src/hooks/useRedux.ts`

Hooks pre-tipados para evitar repetir los genéricos en cada componente:

```typescript
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "../store";

// En vez de: useDispatch<AppDispatch>() en cada componente
export const useAppDispatch = () => useDispatch<AppDispatch>();

// En vez de: useSelector<RootState, T>(...) en cada componente
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

---

## 12. Paso 10 — Componentes Reutilizables

**Carpeta:** `src/components/common/`

Se crearon 10 componentes genéricos siguiendo el principio _Open/Closed_ (extensibles sin modificar):

| Componente        | Props clave                             | Uso                      |
| ----------------- | --------------------------------------- | ------------------------ |
| `Button`          | variant, size, fullWidth, loading, icon | Botones en toda la app   |
| `Card`            | accentColor, style                      | Tarjetas de proyecto     |
| `Badge`           | label, variant, backgroundColor         | Tags de estado y oficios |
| `Input`           | label, icon, error                      | Campos de texto          |
| `DatePickerField` | label, value, onPress                   | Selector de fecha        |
| `SelectField`     | label, value, placeholder, onPress      | Selector dropdown        |
| `ProgressBar`     | current, target, showDualColor          | Barra de progreso        |
| `TabFilter`       | tabs, activeTab, onTabChange            | Filtros horizontales     |
| `StepIndicator`   | currentStep, totalSteps                 | Indicador de paso        |
| `IconLabel`       | icon, text                              | Texto con ícono          |

Cada componente:

- Acepta `style` como prop para personalización
- Usa `React.memo()` para evitar re-renders
- Toma colores/fuentes de las constantes centrales

---

## 13. Paso 11 — Navegación

### AppNavigator (Stack principal)

**Archivo:** `src/navigation/AppNavigator.tsx`

```
NavigationContainer
  └── Stack.Navigator (JS-based, @react-navigation/stack)
       ├── MainTabs → BottomTabNavigator
       ├── CreateProject → Modal (slide from bottom)
       └── ProjectDetail → Push screen
```

### BottomTabNavigator

**Archivo:** `src/navigation/BottomTabNavigator.tsx`

```
Tab.Navigator
  ├── Projects  (ícono: layers)
  ├── Calendar  (ícono: calendar)
  ├── Profile   (ícono: users)
  └── Settings  (ícono: settings)
```

**Nota:** Usamos `@react-navigation/stack` (JS) en lugar de `native-stack` para evitar errores de Fabric/New Architecture con react-native-screens.

---

## 14. Paso 12 — Pantallas (Screens)

### ProjectsScreen — Pantalla principal

```
┌─────────────────────────┐
│ My Projects    [+ Create]│  ← ProjectHeader
├─────────────────────────┤
│ █████░░░  2/5 projects  │  ← MonthlyVelocity + ProgressBar
├─────────────────────────┤
│ All | Draft | Open | IP │  ← TabFilter
├─────────────────────────┤
│ ┌─ Project Card ──────┐ │  ← ProjectCard (dentro de ProjectList)
│ │ Kitchen Remodel     │ │
│ │ Oakland, CA         │ │
│ │ $18,500 Budget      │ │
│ │ [ELECTRICIAN] [CARP]│ │
│ │ [Add Progress]      │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

**Conexión Redux en ProjectsScreen:**

```typescript
const ProjectsScreen = () => {
  const dispatch = useDispatch();
  const projects = useSelector(selectFilteredProjects); // ← Lee del store
  const velocity = useSelector(selectMonthlyVelocity);

  useEffect(() => {
    dispatch(projectActions.fetchProjectsRequest()); // ← Dispara la saga
  }, []);

  // El flujo: dispatch → saga → API → put(success) → store actualizado → re-render
};
```

### CreateProjectScreen — Formulario multi-paso

- **Paso 1:** Título, ubicación, fechas
- **Paso 2:** Requisitos de oficios (trade, headcount, rate)
- Al submit: `dispatch(projectActions.createProjectRequest({ request: data }))`

---

## 15. Paso 13 — Punto de Entrada (App.tsx)

```typescript
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>   {/* Requerido por stack nav */}
      <Provider store={store}>                       {/* ★ Inyecta Redux */}
        <SafeAreaProvider>                           {/* Safe areas iOS */}
          <StatusBar style="dark" />
          <AppNavigator />                           {/* Navegación */}
        </SafeAreaProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
```

El `<Provider store={store}>` hace que **toda la app** pueda acceder al store Redux mediante `useSelector` y `useDispatch`.

---

## 16. Flujo Completo: Crear un Proyecto

```
USUARIO                    COMPONENTE               REDUX                SAGA                API
  │                           │                       │                   │                   │
  │ Toca "Create Project"     │                       │                   │                   │
  │──────────────────────────>│                       │                   │                   │
  │                           │ dispatch(              │                   │                   │
  │                           │  createProjectRequest) │                   │                   │
  │                           │──────────────────────>│                   │                   │
  │                           │                       │ isLoading = true  │                   │
  │                           │                       │                   │                   │
  │                           │                       │ takeLatest ────── │                   │
  │                           │                       │                   │                   │
  │                           │                       │                   │ call(             │
  │                           │                       │                   │  service.create)  │
  │                           │                       │                   │──────────────────>│
  │                           │                       │                   │                   │
  │                           │                       │                   │   newProject      │
  │                           │                       │                   │<──────────────────│
  │                           │                       │                   │                   │
  │                           │                       │ put(createProject │                   │
  │                           │                       │   Success)        │                   │
  │                           │                       │<──────────────────│                   │
  │                           │                       │                   │                   │
  │                           │                       │ projects.unshift  │                   │
  │                           │                       │ isLoading = false │                   │
  │                           │                       │                   │                   │
  │                           │ useSelector detecta   │                   │                   │
  │                           │ cambio → re-render    │                   │                   │
  │                           │<──────────────────────│                   │                   │
  │                           │                       │                   │                   │
  │ Ve el nuevo proyecto      │                       │                   │                   │
  │<──────────────────────────│                       │                   │                   │
```

---

## 17. Diagrama de Flujo Redux + Saga

```
┌──────────────────────────────────────────────────────────────┐
│                        REDUX STORE                            │
│                                                               │
│  ┌─────────────┐    ┌─────────────────────────────────┐      │
│  │  UI Slice   │    │        Project Slice             │      │
│  │             │    │                                   │      │
│  │ • modalOpen │    │ • projects: IProject[]            │      │
│  │ • formStep  │    │ • isLoading: boolean              │      │
│  │             │    │ • error: string | null            │      │
│  └─────────────┘    │ • activeFilter: 'ALL' | Status    │      │
│                     │ • monthlyTarget: number            │      │
│                     └────────────────┬──────────────────┘      │
│                                      │                         │
│  ┌───────── MIDDLEWARE ──────────────┤                         │
│  │                                   │                         │
│  │  action → [sagaMiddleware] ───────┤                         │
│  │             │                     │                         │
│  │             ▼                     │                         │
│  │      ┌─────────────┐            │                         │
│  │      │ projectSaga │            │                         │
│  │      │             │            │                         │
│  │      │ takeLatest: │            │                         │
│  │      │  fetch ─────┼──> call(projectService.getAll)       │
│  │      │  create ────┼──> call(projectService.create)       │
│  │      │  delete ────┼──> call(projectService.remove)       │
│  │      │  update ────┼──> call(projectService.updateStatus) │
│  │      │             │            │                         │
│  │      │  result ────┼──> put(successAction)                │
│  │      │  error ─────┼──> put(failureAction)                │
│  │      └─────────────┘            │                         │
│  └──────────────────────────────────┘                         │
│                                                               │
│  ┌─────────── SELECTORS ────────────────────────────────┐    │
│  │ selectFilteredProjects (memoized con createSelector)  │    │
│  │ selectMonthlyVelocity  (memoized con createSelector)  │    │
│  │ selectProjectById, selectProjectLoading, etc.         │    │
│  └───────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
         │                              ▲
         ▼ useSelector                  │ useDispatch
┌──────────────────────────────────────────────────────────────┐
│                      COMPONENTES REACT                        │
│                                                               │
│  ProjectsScreen → ProjectHeader, MonthlyVelocity,            │
│                   TabFilter, ProjectList → ProjectCard         │
│                                                               │
│  CreateProjectScreen → ProjectForm (Step 1 + Step 2)          │
│                                                               │
│  ProjectDetailScreen → Badge, IconLabel, Card, ProgressBar    │
└──────────────────────────────────────────────────────────────┘
```

---

## 18. Problemas Resueltos (Fabric / New Architecture)

### Error: "expected dynamic type 'boolean', but had type 'string'"

React Native 0.81 usa la **New Architecture (Fabric)**, que es más estricta con los tipos de las props de estilo. Se realizaron los siguientes cambios:

| Problema                                       | Solución                                              |
| ---------------------------------------------- | ----------------------------------------------------- |
| `condition && styles.name` en arrays de estilo | Cambiado a `condition ? styles.name : undefined`      |
| `width: "100%"` / `height: "100%"`             | Cambiado a `alignSelf: "stretch"` o valores numéricos |
| `textTransform: "uppercase"`                   | Eliminado, usando `label.toUpperCase()` en JSX        |
| `borderStyle: "dashed"`                        | Eliminado (no soportado en Fabric)                    |
| `maxHeight: "50%"`                             | Cambiado a valor numérico `maxHeight: 400`            |
| `fontWeight: '600'` en estilo inline           | Movido a `StyleSheet.create()`                        |

### Cambio de Native Stack a JS Stack

Se reemplazó `@react-navigation/native-stack` por `@react-navigation/stack` (basado en JS) para evitar conflictos con react-native-screens en Fabric.

---

## Resumen: ¿Cómo agregar una nueva feature?

1. **Definir interfaz** en `src/interfaces/`
2. **Crear servicio** en `src/api/services/`
3. **Crear slice** con `createSlice()` (estado + acciones + reducers)
4. **Crear saga** con `takeLatest` para las operaciones async
5. **Agregar selectors** memoizados con `createSelector`
6. **Registrar** el reducer en `rootReducer.ts` y la saga en `rootSaga.ts`
7. **Crear componentes** reutilizables en `components/common/`
8. **Crear pantalla** que use `useSelector` + `useDispatch`
9. **Agregar ruta** en la navegación

# Implementation Plan: React Native CLI Learning Playground

**Branch**: `[001-rn-cli-playground]` | **Date**: 2026-05-11 | **Spec**: `/specs/001-rn-cli-playground/spec.md`
**Input**: Feature specification from `/specs/001-rn-cli-playground/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Build a production-style React Native CLI learning playground that teaches modern mobile patterns through cohesive modules rather than isolated demos. The plan uses a TypeScript-first, feature-based architecture with React Navigation for routing, TanStack React Query for server state, ky plus Zod for typed network boundaries, React Hook Form for forms, reusable shared UI, and business logic extracted into feature hooks and services; New Architecture compatibility is treated as a hard constraint.

## Technical Context

**Language/Version**: TypeScript 5.x on current stable React Native CLI baseline  
**Primary Dependencies**: React Native CLI, React Navigation, TanStack React Query, ky, React Hook Form, Zod  
**Storage**: AsyncStorage for learner progress and selected resumable state; optional React Query persistence only if Phase 1 proves it necessary  
**Testing**: Jest + React Native Testing Library for unit/component coverage; limited end-to-end coverage for critical learning flows  
**Target Platform**: React Native mobile app; platform priority is blocked pending resolution of spec vs constitution conflict  
**Project Type**: Mobile application  
**Performance Goals**: Typical interactions should feel responsive on emulator and mid-range devices; avoid unnecessary screen re-renders and list regressions; teach efficient patterns explicitly  
**Constraints**: React Native CLI only, minimal third-party dependencies, business logic outside screens, reusable UI, New Architecture compatibility, cohesive learning-product UX, offline-aware behavior  
**Scale/Scope**: Single mobile app with guided modules for core app flows, device capabilities, resilience/performance topics, and release-readiness guidance

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Pass: React Native CLI only; no Expo runtime or workflow is introduced.
- Pass: TypeScript-first architecture remains the default for all app code.
- Pass: React Navigation and TanStack React Query are the planned standards for routing and server state.
- Pass: Feature-based structure, reusable UI, and business logic extraction are explicit plan decisions.
- Pass: Minimal-dependency policy is preserved by choosing narrow libraries for networking, forms, and validation.
- Risk: The constitution requires iOS-first delivery, while the feature spec states Android is the first target platform. This must be reconciled before implementation begins.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

# Implementation Plan: React Native CLI Learning Playground

**Branch**: `[001-rn-cli-playground]` | **Date**: 2026-05-11 | **Spec**: [specs/001-rn-cli-playground/spec.md](specs/001-rn-cli-playground/spec.md)
**Input**: Feature specification from `/specs/001-rn-cli-playground/spec.md`

## Summary

Build a production-style React Native CLI playground app that teaches modern mobile development through guided modules for authentication, navigation, forms, API integration, lists, persistence, device capabilities, offline behavior, performance, error handling, and release readiness. The implementation will use a TypeScript-first, feature-based architecture with React Navigation, TanStack React Query, ky, React Hook Form, Zod, AsyncStorage, secure token storage, and narrow native adapters that remain compatible with React Native New Architecture.

## Technical Context

**Language/Version**: TypeScript 5.x on the latest stable React Native CLI baseline compatible with New Architecture  
**Primary Dependencies**: React Native CLI, React Navigation, TanStack React Query, ky, React Hook Form, Zod, AsyncStorage, secure storage adapter, React Native Reanimated, React Native Gesture Handler, permission and device-capability adapters selected for New Architecture compatibility  
**Storage**: AsyncStorage for non-sensitive learner progress and settings; iOS Keychain-backed secure storage for tokens and other sensitive values  
**Testing**: Jest, React Native Testing Library, ESLint, Prettier, targeted unit/component coverage for hooks, services, schemas, and reusable UI  
**Target Platform**: iOS first for implementation, simulator validation, signing, and release preparation; Android release workflow remains part of the app's learning content  
**Project Type**: Mobile application  
**Performance Goals**: 60 fps for primary transitions and gestures, initial learning-home render within 2 seconds on a representative iOS simulator, paginated lists that remain responsive under larger datasets, predictable recovery from offline and background-resume flows  
**Constraints**: React Native CLI only, no Expo, TypeScript-only source, feature-based architecture, API logic outside screens, business logic in hooks/services/stores, reusable UI-first approach, minimal dependencies, iOS permission flows, Xcode and CocoaPods for debug/release, compatibility with React Native New Architecture  
**Scale/Scope**: One learning playground app with roughly 12-15 feature modules, 25-35 screens or routed surfaces, a shared UI layer, platform adapters, and a small demo API surface for auth, module progress, and paginated content

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **React Native CLI Only**: PASS. The plan uses React Native CLI, Xcode, and CocoaPods only. No Expo runtime or Expo-managed workflow is introduced.
- **TypeScript-First Codebase**: PASS. All planned source code, schemas, API clients, navigation types, and feature modules are TypeScript-first.
- **iOS-First Product Delivery**: PASS. Planning follows the current user request and constitution by making iOS the implementation target. The earlier spec's Android-first statement is treated as superseded by the latest planning input; Android remains in scope as a learning module for release workflow rather than as the primary implementation target.
- **Functional Architecture and Predictable State**: PASS. Navigation is standardized on React Navigation, server state on TanStack React Query, and business logic is kept out of screens.
- **Simplicity, Reuse, and Maintainability**: PASS. Shared UI is intentionally small and reusable, dependencies are limited to architecture-critical libraries, and native capabilities are isolated behind adapters.

**Post-Design Re-check**

- PASS. The data model, API contract, quickstart, and project structure preserve React Native CLI, TypeScript, iOS-first delivery, feature ownership, reusable UI, and minimal dependency boundaries.

## Project Structure

### Documentation (this feature)

```text
specs/001-rn-cli-playground/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── playground-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── App.tsx
│   ├── providers/
│   ├── bootstrap/
│   └── state/
├── config/
│   ├── env/
│   ├── constants/
│   └── featureFlags/
├── navigation/
│   ├── root/
│   ├── auth/
│   ├── labs/
│   └── types/
├── features/
│   ├── auth/
│   │   ├── screens/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   ├── modules/
│   ├── forms/
│   ├── lists/
│   ├── storage/
│   ├── permissions/
│   ├── media/
│   ├── location/
│   ├── notifications/
│   ├── biometrics/
│   ├── animations/
│   ├── offline/
│   ├── lifecycle/
│   ├── performance/
│   └── release/
├── shared/
│   ├── ui/
│   ├── hooks/
│   ├── utils/
│   ├── types/
│   └── errors/
├── services/
│   ├── api/
│   ├── storage/
│   ├── permissions/
│   ├── notifications/
│   └── device/
├── assets/
└── test-utils/

ios/
├── Podfile
└── RNCrash/

android/
└── app/

__tests__/
├── unit/
├── component/
└── integration/
```

**Structure Decision**: Use a single React Native app with a thin app shell and explicit `config`, `navigation`, `features`, `shared`, and `services` layers. Each feature owns its screens, components, hooks, services, types, and store surface. Shared code is reserved for reusable UI and cross-feature infrastructure. This keeps guided learning modules cohesive while preserving a maintainable architecture that matches the constitution.

## Complexity Tracking

No constitution violations require justification at planning time.

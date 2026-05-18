# RNCrash Constitution

## Core Principles

### I. React Native CLI Only

The application must be built with React Native CLI. Expo must not be introduced for app runtime, build, navigation, native module access, or release workflows. Any proposal that depends on Expo-specific tooling is non-compliant unless this constitution is formally amended.

### II. TypeScript-First Codebase

All application source code must be written in TypeScript, including screens, components, hooks, services, navigation setup, and shared utilities. New JavaScript source files are not allowed except where required by React Native tooling or third-party configuration. Public interfaces, API contracts, and shared models must be explicitly typed.

### III. iOS-First Product Delivery

iOS is the primary target platform for initial delivery. Architecture, QA, performance profiling, and release readiness must optimize for iOS behavior first while avoiding decisions that unnecessarily block later Android support. Platform-specific code is acceptable when required, but it must be isolated and justified.

### IV. Functional Architecture and Predictable State

UI must be implemented with functional components and React Hooks. Routing must use React Navigation, and server state must use TanStack React Query. Business logic should be extracted from screens into hooks, services, or feature modules so components remain focused on composition and presentation.

### V. Simplicity, Reuse, and Maintainability

The codebase must follow a feature-based folder architecture, prefer reusable UI components over duplicated screen-local implementations, and keep third-party dependencies to the minimum necessary set. Every new dependency must have a clear justification, ongoing maintenance confidence, and a narrower cost than building the required functionality in-house. Performance and maintainability take priority over convenience abstractions.

## Technical Standards

The project must organize application code by feature, with each feature owning its screens, hooks, services, types, and tests where applicable. Shared code should exist only when reused across multiple features and should be placed in clear, stable common areas such as reusable UI, core utilities, or app infrastructure.

ESLint and Prettier are mandatory and must be kept active for the repository. Code submitted for review must pass linting and formatting checks relevant to the changed surface.

React Navigation is the single routing standard. TanStack React Query is the standard for remote and cached server state. Local UI state should remain local unless there is a demonstrated cross-screen or persistence requirement.

Performance-sensitive areas must avoid unnecessary re-renders, oversized dependency additions, excessive prop drilling through unstable interfaces, and screen components that combine data fetching, transformation, and rendering concerns in one place.

## Development Workflow and Quality Gates

All new work must align with the feature-based architecture before implementation begins. Pull requests and reviews must verify the following:

- React Native CLI remains the app foundation and no Expo dependency or workflow has been introduced.
- All new source code is TypeScript and uses functional React patterns.
- Navigation changes are implemented with React Navigation conventions.
- Server data access and caching use TanStack React Query where applicable.
- Reusable UI has been favored over copy-pasted component structures.
- New dependencies are justified and minimal.
- Linting and formatting have been run for the touched code.
- The change preserves or improves performance and long-term maintainability.

When a shortcut conflicts with architecture consistency, predictable state management, or performance on iOS, the shortcut must be rejected.

## Governance

This constitution supersedes local preferences, temporary implementation shortcuts, and undocumented team habits. All significant architectural decisions must be evaluated against these principles during planning, implementation, and review.

Amendments require documented rationale, the exact rule changes, and an explanation of migration impact on existing code. Version updates follow semantic versioning for the constitution itself: major for breaking governance changes, minor for new principles or materially expanded guidance, and patch for clarifications that do not change intent.

Compliance review is mandatory for every pull request affecting architecture, dependencies, navigation, state management, or project tooling.

**Version**: 1.0.0 | **Ratified**: 2026-05-11 | **Last Amended**: 2026-05-11

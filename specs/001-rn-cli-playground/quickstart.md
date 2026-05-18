# Quickstart: React Native CLI Learning Playground

## Prerequisites

- Node.js LTS and a package manager supported by the team
- Watchman for local React Native development
- Xcode with iOS Simulator installed
- CocoaPods available from the command line
- Ruby environment capable of running `pod install`
- A physical iPhone or simulator profile for permissions, camera-library fallback, location, and notification testing

## Initial Setup

1. Bootstrap the React Native CLI app in the repository root with the TypeScript template and keep New Architecture enabled.
2. Install the core app dependencies: React Navigation, TanStack React Query, ky, React Hook Form, Zod, AsyncStorage, secure storage, Reanimated, Gesture Handler, and the minimal capability adapters selected during implementation.
3. Install iOS pods from the `ios/` directory.
4. Configure Xcode signing for local development as soon as the native project exists so notification and release workflows are not blocked later.

## Recommended Implementation Order

1. Build the project foundation: app shell, provider tree, config, navigation container, query client, API client, error boundary, and shared status components.
2. Establish the feature-based folder structure with `app`, `features`, `shared`, `services`, `navigation`, and `config` layers.
3. Implement the authentication module with secure token storage, guarded navigation, and resumable session behavior.
4. Implement API integration and React Query patterns, including loading, empty, and error states.
5. Implement form modules using React Hook Form and Zod with reusable field components.
6. Implement paginated list and detail modules with FlatList optimization and caching.
7. Add learner-progress persistence with AsyncStorage and explicit resume logic.
8. Introduce the permissions, media, location, biometrics, and notifications adapters one capability at a time.
9. Add animation, gesture, offline, lifecycle, and performance learning modules.
10. Finalize iOS release preparation, signing validation, archive workflow, and TestFlight readiness.
11. Add the Android release learning content after the iOS-first implementation path is stable.

## Validation Milestones

1. The app launches on iOS simulator with the provider tree, typed navigation, linting, and formatting configured.
2. The authentication and module-home flow works with secure session persistence.
3. Remote data modules show loading, empty, populated, and error states backed by React Query.
4. Native capability labs handle granted, denied, blocked, unsupported, and retry states cleanly.
5. Large lists and animated interactions remain responsive on representative simulator hardware.
6. An iOS release candidate can be archived from Xcode with signing configured, and the Android release checklist remains available as in-app learning content.

## Notes for Implementation

- Keep API logic in `services` and feature services, not inside screen components.
- Keep shared UI focused on reusable presentation patterns rather than feature-specific behavior.
- Prefer adding one dependency only when it unlocks a clear requirement that the platform or current stack does not already cover.
- Re-check React Native New Architecture compatibility before adopting any native module.
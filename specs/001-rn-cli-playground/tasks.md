# Tasks: React Native CLI Learning Playground

**Input**: Design documents from `/specs/001-rn-cli-playground/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Include targeted unit and component validation where the plan explicitly calls for quality checks around schemas, hooks, shared UI, offline behavior, and performance-sensitive surfaces.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently after foundational work is complete.

## Phase 1: Setup

**Purpose**: Initialize the React Native CLI TypeScript workspace and baseline developer tooling for iOS-first delivery.

- [x] T001 Initialize the React Native CLI TypeScript app shell in package.json, app.json, index.js, and tsconfig.json
- [x] T002 Configure the iOS-first native baseline in ios/Podfile, ios/RNCrash/Info.plist, and ios/RNCrash.xcodeproj/project.pbxproj
- [x] T003 [P] Configure ESLint scripts and rules in eslint.config.js, .eslintignore, and package.json
- [x] T004 [P] Configure Prettier in .prettierrc.js and .prettierignore
- [x] T005 [P] Configure absolute imports in tsconfig.json, babel.config.js, and metro.config.js
- [x] T006 Create source-layer barrel files in src/app/index.ts, src/config/index.ts, src/features/index.ts, src/navigation/index.ts, src/services/index.ts, and src/shared/index.ts
- [x] T007 Create environment configuration scaffolding in .env.example, src/config/env/index.ts, and src/config/env/types.ts
- [x] T008 Replace default sample app content with project bootstrap wiring in App.tsx, src/app/App.tsx, and README.md

---

## Phase 2: Foundational

**Purpose**: Establish the core architecture and shared infrastructure required by every learning module.

**⚠️ CRITICAL**: No user story work should begin until this phase is complete.

- [ ] T009 Create the app provider shell in src/app/providers/AppProviders.tsx, src/app/bootstrap/createApp.tsx, and src/app/App.tsx
- [ ] T010 [P] Create shared screen and status primitives in src/shared/ui/Screen.tsx, src/shared/ui/LoadingState.tsx, src/shared/ui/EmptyState.tsx, and src/shared/ui/ErrorState.tsx
- [ ] T011 [P] Create the shared error model and boundary in src/shared/errors/AppError.ts, src/shared/errors/ErrorBoundary.tsx, and src/app/providers/ErrorBoundaryProvider.tsx
- [ ] T012 [P] Create app constants and feature flags in src/config/constants/modules.ts and src/config/featureFlags/index.ts
- [ ] T013 Create learning module domain types and seed content in src/features/modules/types/module.ts and src/features/modules/data/modules.ts
- [ ] T014 [P] Create shared render helpers and test bootstrapping in src/test-utils/renderApp.tsx, jest.config.js, and jest.setup.ts
- [ ] T015 [P] Document iOS setup and CocoaPods workflows in docs/ios/setup.md and docs/ios/cocoapods.md
- [ ] T016 Validate the foundation with baseline render coverage in **tests**/component/app/AppShell.test.tsx and package.json

**Checkpoint**: Foundation ready. User stories can now be implemented independently.

---

## Phase 3: User Story 1 - Complete Guided Feature Labs (Priority: P1) 🎯 MVP

**Goal**: Deliver the core learning path for authentication, navigation, forms, API integration, list rendering, and resumable progress.

**Independent Test**: Launch the iOS app, sign in through the guided flow, move through the module home and lab routes, submit the form lab, load the paginated feed lab, and confirm that module progress persists after relaunch.

### Implementation for User Story 1

- [ ] T017 [P] [US1] Add learning notes for core labs in docs/learning/core-labs.md
- [ ] T018 [P] [US1] Create typed route contracts for onboarding and core labs in src/navigation/types/routes.ts
- [ ] T019 [US1] Implement the root and labs navigators in src/navigation/root/RootNavigator.tsx and src/navigation/labs/LabsNavigator.tsx
- [ ] T020 [P] [US1] Create authentication schemas and session types in src/features/auth/schemas/authSchema.ts and src/features/auth/types/session.ts
- [ ] T021 [US1] Implement the authentication service and session hook in src/features/auth/services/authService.ts and src/features/auth/hooks/useAuth.ts
- [ ] T022 [US1] Implement the sign-in screen and session status UI in src/features/auth/screens/SignInScreen.tsx and src/features/auth/components/SessionStatusCard.tsx
- [ ] T023 [P] [US1] Create reusable form field wrappers in src/shared/ui/form/TextField.tsx and src/shared/ui/form/FormMessage.tsx
- [ ] T024 [US1] Implement the guided form lab flow in src/features/forms/screens/ProfileFormLabScreen.tsx and src/features/forms/hooks/useProfileFormLab.ts
- [ ] T025 [P] [US1] Implement the ky client and React Query providers in src/services/api/httpClient.ts, src/services/api/queryClient.ts, and src/app/providers/QueryProvider.tsx
- [ ] T026 [US1] Implement the modules home and feed labs in src/features/modules/screens/ModulesHomeScreen.tsx, src/features/lists/screens/FeedLabScreen.tsx, and src/features/lists/hooks/useFeedLab.ts
- [ ] T027 [US1] Implement learner progress persistence for core labs in src/services/storage/progressStorage.ts and src/features/modules/hooks/useModuleProgress.ts
- [ ] T028 [P] [US1] Add validation coverage for auth, forms, and progress persistence in **tests**/unit/features/auth/authSchema.test.ts, **tests**/component/features/forms/ProfileFormLabScreen.test.tsx, and **tests**/unit/services/storage/progressStorage.test.ts
- [ ] T029 [US1] Document the iOS simulator walkthrough and remove leftover sample references in README.md and docs/learning/core-labs.md

**Checkpoint**: User Story 1 is functional and testable as the MVP learning path.

---

## Phase 4: User Story 2 - Practice Native Device Features Safely (Priority: P2)

**Goal**: Deliver guided labs for iOS permissions, media access, location, biometrics, notifications, gestures, and animations with clear supported and unsupported states.

**Independent Test**: Open each native-capability lab on iOS, grant and deny permissions, verify the camera-library fallback, location status handling, biometric prompt behavior, push-permission UI, and gesture/animation interactions, and confirm unsupported states are explained clearly.

### Implementation for User Story 2

- [ ] T030 [P] [US2] Add learning notes for device-capability labs in docs/learning/device-capabilities.md
- [ ] T031 [P] [US2] Create capability and permission state types in src/features/permissions/types/capability.ts and src/services/permissions/types.ts
- [ ] T032 [US2] Implement the iOS permission adapter and permission hook in src/services/permissions/permissionService.ts and src/features/permissions/hooks/useCapabilityPermission.ts
- [ ] T033 [US2] Implement the permission lab screen and shared permission UI in src/features/permissions/screens/PermissionLabScreen.tsx and src/shared/ui/PermissionStateCard.tsx
- [ ] T034 [P] [US2] Implement the media adapter and media lab in src/services/device/mediaService.ts and src/features/media/screens/MediaLabScreen.tsx
- [ ] T035 [P] [US2] Implement the location adapter and location lab in src/services/device/locationService.ts and src/features/location/screens/LocationLabScreen.tsx
- [ ] T036 [P] [US2] Implement the biometric adapter and biometric lab in src/services/device/biometricService.ts and src/features/biometrics/screens/BiometricLabScreen.tsx
- [ ] T037 [US2] Implement the push notification service and notification lab in src/services/notifications/pushNotificationService.ts and src/features/notifications/screens/NotificationLabScreen.tsx
- [ ] T038 [US2] Wire iOS permission strings and entitlements in ios/RNCrash/Info.plist and ios/RNCrash/RNCrash.entitlements
- [ ] T039 [P] [US2] Implement gesture and animation labs in src/features/animations/screens/GestureLabScreen.tsx and src/features/animations/components/AnimatedCard.tsx
- [ ] T040 [P] [US2] Add validation coverage for permission states and fallbacks in **tests**/unit/features/permissions/capabilityState.test.ts and **tests**/component/features/permissions/PermissionLabScreen.test.tsx
- [ ] T041 [US2] Document iOS device-capability validation steps in README.md and docs/ios/setup.md

**Checkpoint**: User Story 2 delivers the native capability labs independently of User Story 3.

---

## Phase 5: User Story 3 - Learn Resilience, Performance, and Release Readiness (Priority: P3)

**Goal**: Deliver offline, lifecycle, performance, error-recovery, iOS release, TestFlight, and Android release-workflow learning modules.

**Independent Test**: Simulate offline transitions, background and resume the app, compare performance-focused list behavior, trigger recoverable errors, complete the iOS release-readiness module, and review the Android release workflow module without depending on device-capability labs.

### Implementation for User Story 3

- [ ] T042 [P] [US3] Add learning notes for resilience and release topics in docs/learning/resilience-and-release.md
- [ ] T043 [P] [US3] Implement connectivity and offline state services in src/services/device/connectivityService.ts and src/features/offline/hooks/useConnectivity.ts
- [ ] T044 [US3] Implement the offline recovery lab and pending-action UI in src/features/offline/screens/OfflineRecoveryLabScreen.tsx and src/features/offline/components/PendingActionBanner.tsx
- [ ] T045 [P] [US3] Implement lifecycle tracking and resume labs in src/features/lifecycle/hooks/useAppLifecycle.ts and src/features/lifecycle/screens/LifecycleLabScreen.tsx
- [ ] T046 [P] [US3] Implement the performance lab and optimized list components in src/features/performance/screens/PerformanceLabScreen.tsx and src/features/performance/components/OptimizedFeedList.tsx
- [ ] T047 [US3] Implement normalized retry and error-recovery views in src/shared/errors/errorMapper.ts and src/features/modules/components/RetryStateView.tsx
- [ ] T048 [P] [US3] Add validation coverage for offline, lifecycle, and performance flows in **tests**/unit/features/offline/offlineReducer.test.ts, **tests**/unit/features/lifecycle/useAppLifecycle.test.ts, and **tests**/component/features/performance/PerformanceLabScreen.test.tsx
- [ ] T049 [US3] Implement the iOS release-readiness lab and checklist data in src/features/release/screens/IOSReleaseLabScreen.tsx and src/features/release/data/iosReleaseChecklist.ts
- [ ] T050 [US3] Implement the Android release workflow learning lab in src/features/release/screens/AndroidReleaseLabScreen.tsx and src/features/release/data/androidReleaseChecklist.ts
- [ ] T051 [US3] Document Xcode signing, archive, and TestFlight preparation in docs/ios/release.md and ios/RNCrash.xcodeproj/project.pbxproj
- [ ] T052 [US3] Document resilience and release validation steps in README.md and docs/learning/resilience-and-release.md

**Checkpoint**: All three user stories are independently functional and demonstrable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Clean up shared surfaces, finalize documentation, and verify the end-to-end learning experience.

- [ ] T053 [P] Refresh shared documentation across README.md, docs/learning/core-labs.md, docs/learning/device-capabilities.md, and docs/learning/resilience-and-release.md
- [ ] T054 Normalize cross-layer exports in src/app/index.ts, src/features/index.ts, src/services/index.ts, and src/shared/index.ts
- [ ] T055 Audit loading, empty, and error state consistency in src/shared/ui/LoadingState.tsx, src/shared/ui/EmptyState.tsx, and src/shared/ui/ErrorState.tsx
- [ ] T056 [P] Run final lint and targeted test script alignment in package.json, jest.config.js, and eslint.config.js
- [ ] T057 Review dependency and security notes in README.md and docs/ios/release.md
- [ ] T058 Validate quickstart accuracy against delivered behavior in specs/001-rn-cli-playground/quickstart.md and README.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; start immediately.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational; recommended MVP first.
- **User Story 2 (Phase 4)**: Depends on Foundational; can run after or alongside US1 if staffing allows.
- **User Story 3 (Phase 5)**: Depends on Foundational; can start independently once shared infrastructure is ready.
- **Polish (Phase 6)**: Depends on the desired user stories being complete.

### User Story Dependencies

- **US1**: No dependency on US2 or US3 once Foundational is complete.
- **US2**: No dependency on US1 or US3 once Foundational is complete, but benefits from shared navigation and status primitives created earlier.
- **US3**: No dependency on US2 once Foundational is complete; it may reuse shared feedback and release-module patterns from US1.

### Within Each User Story

- Learning notes and type definitions before feature integration.
- Services and hooks before screens that consume them.
- Shared UI before feature-specific usage.
- Validation tasks after core implementation for the same slice.
- Documentation cleanup before closing the story.

### Parallel Opportunities

- T003, T004, T005 can run in parallel during Setup.
- T010, T011, T012, T014, and T015 can run in parallel during Foundational work.
- In US1, T017, T018, T020, T023, T025, and T028 can run in parallel where dependencies permit.
- In US2, T030, T031, T034, T035, T036, T039, and T040 can run in parallel after permission types exist.
- In US3, T042, T043, T045, T046, and T048 can run in parallel after shared error and status infrastructure exists.

---

## Parallel Example: User Story 1

```text
T017 [US1] Add learning notes for core labs in docs/learning/core-labs.md
T018 [US1] Create typed route contracts in src/navigation/types/routes.ts
T020 [US1] Create authentication schemas and session types in src/features/auth/schemas/authSchema.ts and src/features/auth/types/session.ts
T023 [US1] Create reusable form field wrappers in src/shared/ui/form/TextField.tsx and src/shared/ui/form/FormMessage.tsx
T025 [US1] Implement the ky client and React Query providers in src/services/api/httpClient.ts, src/services/api/queryClient.ts, and src/app/providers/QueryProvider.tsx
```

## Parallel Example: User Story 2

```text
T030 [US2] Add learning notes for device-capability labs in docs/learning/device-capabilities.md
T031 [US2] Create capability and permission state types in src/features/permissions/types/capability.ts and src/services/permissions/types.ts
T034 [US2] Implement the media adapter and media lab in src/services/device/mediaService.ts and src/features/media/screens/MediaLabScreen.tsx
T035 [US2] Implement the location adapter and location lab in src/services/device/locationService.ts and src/features/location/screens/LocationLabScreen.tsx
T036 [US2] Implement the biometric adapter and biometric lab in src/services/device/biometricService.ts and src/features/biometrics/screens/BiometricLabScreen.tsx
T039 [US2] Implement gesture and animation labs in src/features/animations/screens/GestureLabScreen.tsx and src/features/animations/components/AnimatedCard.tsx
```

## Parallel Example: User Story 3

```text
T042 [US3] Add learning notes for resilience and release topics in docs/learning/resilience-and-release.md
T043 [US3] Implement connectivity and offline state services in src/services/device/connectivityService.ts and src/features/offline/hooks/useConnectivity.ts
T045 [US3] Implement lifecycle tracking and resume labs in src/features/lifecycle/hooks/useAppLifecycle.ts and src/features/lifecycle/screens/LifecycleLabScreen.tsx
T046 [US3] Implement the performance lab and optimized list components in src/features/performance/screens/PerformanceLabScreen.tsx and src/features/performance/components/OptimizedFeedList.tsx
T048 [US3] Add validation coverage for offline, lifecycle, and performance flows in __tests__/unit/features/offline/offlineReducer.test.ts, __tests__/unit/features/lifecycle/useAppLifecycle.test.ts, and __tests__/component/features/performance/PerformanceLabScreen.test.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Validate the iOS-first MVP learning path before starting native capability or resilience work.

### Incremental Delivery

1. Setup + Foundational establish the reusable app shell.
2. US1 delivers the first cohesive developer-learning flow.
3. US2 adds native iOS capability labs and supporting notes.
4. US3 adds resilience, performance, and release-readiness coverage.
5. Phase 6 cleans up shared surfaces and confirms documentation accuracy.

### Suggested Team Strategy

1. One developer owns Setup and Foundational tasks through T016.
2. After T016, assign US1, US2, and US3 to separate developers if parallel execution is needed.
3. Reserve Polish tasks for shared stabilization after the target user stories are complete.

---

## Notes

- Every task is sized for a focused coding session.
- iOS-first delivery governs setup, validation, permissions, CocoaPods, Xcode configuration, signing, and TestFlight tasks.
- Android remains in scope only as a learning module, not as the primary implementation target.
- No Expo tasks are included.

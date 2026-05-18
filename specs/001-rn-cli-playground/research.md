# Phase 0 Research: React Native CLI Learning Playground

## Platform and Governance Decisions

- Decision: Treat iOS-first as the controlling implementation target for planning.
  Rationale: The latest user request and the repository constitution both require iOS-first delivery, so the earlier Android-first line in the feature spec must not drive technical planning.
  Alternatives considered: Preserve Android-first from the existing spec; try to keep both platforms equal from day one. Rejected because the first violates the constitution and the second dilutes implementation focus.

- Decision: Use the latest stable React Native CLI baseline with New Architecture enabled.
  Rationale: The playground is intended for deep modern React Native study, so planning around New Architecture reduces the risk of teaching libraries or patterns that are already obsolete.
  Alternatives considered: Opt out of New Architecture; pin an older React Native version. Rejected because both increase future migration cost and reduce training value.

## Architecture Decisions

- Decision: Use a single mobile app with feature-based source ownership plus thin app, navigation, services, shared, and config layers.
  Rationale: This preserves cohesion inside each learning module while keeping reusable UI and infrastructure centralized and teachable.
  Alternatives considered: Layer-by-technical-type folders; screen-centric organization. Rejected because both spread feature behavior across too many places.

- Decision: Keep screens focused on composition and user interaction, with business logic in hooks, services, and feature stores.
  Rationale: Guided flows, async state, validation, and retries are easier to teach and test when orchestration lives outside screen components.
  Alternatives considered: Put API calls and validation directly in screens; introduce a broad global state layer early. Rejected because both increase coupling and re-render complexity.

- Decision: Use React Navigation as the only routing layer with typed route params and a root stack plus nested auth and lab flows.
  Rationale: The route graph is mostly known in advance, and typed static configuration makes deep linking, guarded flows, and nested modules easier to reason about.
  Alternatives considered: Dynamic navigation wrappers; a flat stack with screen-level redirects. Rejected because they hide standard React Navigation patterns and become harder to maintain.

- Decision: Use TanStack React Query as the only server-state solution and connect it to AppState and network reachability.
  Rationale: Mobile refetch behavior depends on lifecycle and connectivity, and React Query already supports those integrations well.
  Alternatives considered: `useEffect` with local state; broader client-state libraries for remote data. Rejected because they make caching and invalidation inconsistent.

- Decision: Use one configured ky client at the network boundary and expose feature-specific API functions.
  Rationale: ky stays close to fetch, keeps the dependency budget small, and centralizes auth headers, retry policy, timeouts, and error normalization.
  Alternatives considered: Raw fetch scattered through features; heavier HTTP client abstractions. Rejected because raw fetch repeats plumbing and larger clients add cost without meaningful learning benefit.

## Validation and State Decisions

- Decision: Validate remote data and form inputs with Zod, and infer TypeScript types from those schemas where possible.
  Rationale: Shared runtime schemas reduce drift between transport models, domain models, and form contracts.
  Alternatives considered: TypeScript-only types; separate form and API validation rules. Rejected because runtime payloads still need validation and duplicated rules drift quickly.

- Decision: Standardize forms on React Hook Form with Zod-based resolvers and reusable field wrappers.
  Rationale: React Hook Form performs well in React Native and supports thin-screen composition with minimal render churn.
  Alternatives considered: Fully controlled `useState` forms; heavier form frameworks. Rejected because they increase boilerplate and render cost.

- Decision: Split persistence between AsyncStorage for non-sensitive learner state and Keychain-backed secure storage for tokens and sensitive values.
  Rationale: The app needs resumable progress plus secure session handling, and these concerns should not share the same storage boundary.
  Alternatives considered: Store everything in AsyncStorage; adopt a higher-complexity storage stack immediately. Rejected because the first weakens security and the second adds unnecessary native overhead.

- Decision: Persist learner progress explicitly and avoid persisting all remote cache state unless a later implementation slice proves the need.
  Rationale: Persisted progress is a product requirement, but full query-cache persistence increases complexity and makes behavior harder to teach.
  Alternatives considered: Persist the full React Query cache from day one; rely only on in-memory progress. Rejected because one is overbuilt and the other fails the resume requirement.

## Native Capability Decisions

- Decision: Wrap permissions, media, location, biometrics, and notifications behind capability adapters.
  Rationale: Native behavior differs by platform and library, so screens should depend on stable app interfaces instead of vendor-specific APIs.
  Alternatives considered: Call native libraries directly from screens; centralize everything in a single monolithic native service. Rejected because both increase coupling.

- Decision: Use a narrow permissions layer based on native iOS permission flows and a maintained React Native permissions adapter.
  Rationale: Multiple labs depend on camera, photo library, location, notification, and biometric access, so one consistent permission vocabulary improves teachability and error handling.
  Alternatives considered: Handle each permission ad hoc inside its feature; implement raw native permission logic immediately. Rejected because both duplicate behavior.

- Decision: Use `react-native-image-picker` for camera and library selection.
  Rationale: It covers the required capture and picker flows with a focused API and without Expo.
  Alternatives considered: Build a custom native media module immediately; use a broader media abstraction. Rejected because they add complexity before it is justified.

- Decision: Use a dedicated location adapter on top of a maintained React Native geolocation library.
  Rationale: Location requires capability checks, permission handling, and error normalization that should be abstracted from features.
  Alternatives considered: Raw platform APIs from feature code; a heavier location stack with unused capabilities. Rejected because they either spread native concerns or add unnecessary surface area.

- Decision: Use a Keychain-compatible biometric adapter that supports prompt, success, cancellation, and unsupported-device states.
  Rationale: The learning goal is to exercise real biometric gating behavior without coupling feature code to secure storage implementation details.
  Alternatives considered: Limit biometrics to secure-storage access control only; use an Expo-only library. Rejected because the first narrows the learning surface and the second is not allowed.

- Decision: Use React Native Reanimated and Gesture Handler as the only animation and gesture foundation.
  Rationale: They are the standard pair for performant gestures and motion in React Native and align with the requested architecture.
  Alternatives considered: Core Animated only; additional gesture or animation wrappers. Rejected because they either limit the learning surface or add redundant abstractions.

- Decision: Plan push notifications through a dedicated notification service that supports permission learning, token registration, and foreground/background message handling.
  Rationale: Push flows touch permissions, lifecycle, device registration, and error handling, so they need one coherent boundary in the app architecture.
  Alternatives considered: Treat push as a UI-only mock; scatter notification logic across screens. Rejected because the first weakens the real-world goal and the second is hard to maintain.

## Quality and Delivery Decisions

- Decision: Treat loading, empty, error, offline, permission, and completion states as shared UI patterns from the start.
  Rationale: The product must feel cohesive rather than like unrelated demos, and these states are repeated across many modules.
  Alternatives considered: Let each feature build its own status views; bring in a large UI kit. Rejected because the first duplicates work and the second increases dependency cost.

- Decision: Add basic unit and component tests around schemas, hooks, API services, adapters, and shared UI rather than aiming for broad end-to-end automation first.
  Rationale: This gives meaningful coverage at architectural seams with lower maintenance cost for a learning-focused app.
  Alternatives considered: Heavier end-to-end coverage from the start; no early automation. Rejected because one is expensive too early and the other weakens quality gates.

- Decision: Build iOS debug, release, signing, and TestFlight preparation into the feature roadmap, while keeping Android release content inside the learning experience.
  Rationale: The current implementation target is iOS-first, but the product scope still includes Android release workflow education.
  Alternatives considered: Drop Android release content; make Android the first delivery platform. Rejected because the first would reduce learning breadth and the second conflicts with current governance.# Research: React Native CLI Learning Playground

- Decision: Keep the app on the latest stable React Native CLI baseline with the New Architecture enabled, and only admit libraries with active maintenance plus verified React Native compatibility.
- Rationale: React Native 0.76+ enables the New Architecture by default, and the playground is explicitly meant to teach modern React Native rather than legacy escape hatches. Planning around New Architecture first reduces future migration work and avoids choosing libraries that depend on old bridge-era assumptions.
- Alternatives considered: Opt out of the New Architecture for easier short-term setup; pin an older React Native release. Rejected because both choices weaken the learning goal and increase long-term churn.

- Decision: Resolve the platform-priority conflict before implementation by aligning the spec and constitution on whether Android-first or iOS-first governs planning and QA.
- Rationale: The feature spec says Android is the first target platform, but the repository constitution says iOS-first delivery is mandatory. The plan cannot honestly pass its constitution gate while those rules disagree.
- Alternatives considered: Ignore the mismatch and proceed with Android-first; silently follow the constitution and disregard the spec. Rejected because either path creates governance drift and invalidates later review.

- Decision: Use a feature-based source layout with a thin app shell, feature-owned domain modules, and a small shared layer for reusable UI and infrastructure.
- Rationale: This matches the constitution, keeps screens from becoming integration dumps, and makes it easier to teach isolated concepts such as auth, forms, offline handling, and device capabilities without duplicating shared primitives.
- Alternatives considered: Layered by technical type; screen-centric folders. Rejected because both approaches tend to spread one feature across many folders and make business logic harder to trace.

- Decision: Keep screens presentation-oriented and move orchestration into feature hooks, services, and mappers.
- Rationale: The playground needs many modules with repeatable flows, error states, and persistence rules. Putting business logic outside screens keeps navigation components easy to read and makes modules easier to test and reuse.
- Alternatives considered: Put fetching, validation, and mutation logic directly in screens; introduce a global state framework early. Rejected because both increase coupling and obscure the learning architecture.

- Decision: Use React Navigation as the single routing layer with typed route params and static configuration where routes are known ahead of time.
- Rationale: React Navigation recommends static configuration when screen lists are mostly fixed because it improves TypeScript support and deep-linking setup. A learning playground has a mostly known route tree, so static configuration keeps routing predictable while preserving type safety.
- Alternatives considered: Dynamic navigator definitions everywhere; custom routing abstractions on top of React Navigation. Rejected because they add boilerplate and hide the standard navigation model the app is supposed to teach.

- Decision: Model navigation as a root stack with nested sections for onboarding, authenticated learning areas, and module detail flows, while keeping route guards in app-level hooks instead of inside screens.
- Rationale: The product mixes gated flows, nested practice paths, and revisitable modules. A root-level navigation composition keeps those concerns explicit without forcing every screen to understand auth and progress rules.
- Alternatives considered: A single flat stack; screen-level redirect logic. Rejected because both become harder to reason about as the module count grows.

- Decision: Treat TanStack React Query as the only server-state solution and explicitly wire React Native lifecycle signals into it using AppState and connectivity state.
- Rationale: TanStack Query already documents React Native integration through focusManager and onlineManager. Mobile behavior differs from web defaults, so the plan should include app-focus and reconnect wiring from the start rather than treating it as a later optimization.
- Alternatives considered: Plain useEffect plus local state for data loading; introducing a broader client-state library for remote data. Rejected because caching, retries, refetch policy, and invalidation become inconsistent quickly.

- Decision: Define a small query convention per feature: stable query keys, colocated query options, optimistic updates only where the learning value is clear, and no duplication of server data into component state.
- Rationale: The app is a teaching tool, so data flow should be easy to inspect. Consistent query keys and feature-local query definitions make cache behavior understandable, while avoiding duplicate state prevents stale-data bugs.
- Alternatives considered: Ad hoc query definitions in screens; mirroring query results into local or global stores. Rejected because both hide the source of truth and complicate invalidation.

- Decision: Build one typed ky client at the app boundary and expose feature-specific API functions instead of calling ky directly from screens or generic helpers.
- Rationale: Ky stays aligned with the Fetch API, has no dependencies, supports hooks, retries, timeouts, and typed JSON handling, and remains small enough for the minimal-dependency goal. A single configured client centralizes auth headers, base URL, timeout, retry, and error normalization decisions.
- Alternatives considered: Raw fetch everywhere; axios-style client with broader abstraction surface. Rejected because raw fetch repeats cross-cutting concerns and a heavier client is unnecessary for this app.

- Decision: Validate untrusted remote data with Zod at the API boundary and derive TypeScript types from schemas instead of maintaining parallel DTO types.
- Rationale: Zod is TypeScript-first, dependency-free, and works well with both service-layer parsing and React Hook Form validation. Using one schema source reduces drift between transport contracts, form rules, and domain models.
- Alternatives considered: TypeScript types without runtime validation; separate validation logic for forms and APIs. Rejected because compile-time types alone do not protect runtime data, and duplicated validation rules drift quickly.

- Decision: Standardize forms on React Hook Form with Zod-based resolvers, reusable field wrappers, and Controller only where React Native inputs require it.
- Rationale: React Hook Form is designed for performance and limited re-renders, and its React Native guidance already centers on Controller for native inputs. Keeping field components reusable and form submission logic outside screens preserves both performance and architecture clarity.
- Alternatives considered: Controlled form state with useState; a heavier form library. Rejected because both increase render pressure and code volume for no learning benefit.

- Decision: Separate state responsibilities clearly: local component state for ephemeral UI, React Query for server state, and persistent storage only for learner progress, session metadata, and explicitly offline-resumable inputs.
- Rationale: The playground covers offline handling and resume behavior, but not every screen state deserves persistence. This boundary keeps the architecture teachable and avoids inventing a large app-wide state layer before it is justified.
- Alternatives considered: Persist broad app state wholesale; add Redux or another global store upfront. Rejected because it increases accidental complexity and hides ownership.

- Decision: Use a minimal persistence layer backed by AsyncStorage for learner progress and selected app settings, and only add React Query cache persistence if offline module requirements prove it necessary.
- Rationale: AsyncStorage is the common baseline for React Native persistence and is sufficient for resumable progress records in a learning app. Deferring query-cache persistence avoids extra plugins and migration burden until real offline requirements demand them.
- Alternatives considered: MMKV-first persistence; persisting the full React Query cache from day one. Rejected because they add native complexity before the plan proves the value.

- Decision: Create a small reusable UI foundation of primitives, field shells, feedback states, and module scaffolds before building module-specific screens.
- Rationale: The spec requires cohesive product behavior rather than disconnected demos. A shared UI layer for loading, empty, error, permission, and completion states keeps the learning experience consistent and reduces copy-paste.
- Alternatives considered: Let each feature build its own UI locally first; adopt a large third-party UI kit. Rejected because the first duplicates patterns and the second conflicts with the minimal-dependency goal.

- Decision: Wrap device capabilities behind feature-local adapters so permission checks, unsupported-device handling, and platform differences stay out of screens.
- Rationale: Camera, location, biometrics, notifications, and permissions are inherently platform-sensitive and are likely to vary in New Architecture readiness across libraries. Adapter boundaries keep the teaching UI stable while containing native churn.
- Alternatives considered: Direct native-library calls from screens; one shared catch-all native service. Rejected because the former spreads platform logic everywhere and the latter becomes a hard-to-maintain god object.

- Decision: Prefer community libraries with narrow scope and New Architecture compatibility for native capabilities, and reject multi-purpose packages that bundle unrelated concerns.
- Rationale: The app already needs navigation, query, networking, forms, and validation. Native capability dependencies should therefore stay narrowly scoped so each one is easier to justify, replace, and explain.
- Alternatives considered: Broad utility suites; custom native modules early. Rejected because they raise maintenance cost without improving the learning plan.

- Decision: Plan error handling as a first-class cross-cutting concern with a normalized app error model, predictable user-facing states, and explicit retry guidance per module.
- Rationale: Error handling is one of the learning objectives, so failures cannot be left to default library behavior alone. A normalized error model lets modules teach network, validation, permission, and unsupported-device failures consistently.
- Alternatives considered: Surface raw library errors; let each screen invent its own error mapping. Rejected because both make the learning experience noisy and inconsistent.

- Decision: Include performance-focused planning rules up front: avoid oversized lists rendered naïvely, do not over-subscribe inactive screens to queries, and keep expensive transformations out of render paths.
- Rationale: Performance optimization is part of the product scope, and React Native New Architecture benefits still depend on application code being structured well. Planning these rules early keeps the app from teaching accidental anti-patterns.
- Alternatives considered: Treat performance as a late tuning pass; use memoization broadly by default. Rejected because late fixes are harder to localize and blanket memoization obscures the core lessons.

- Decision: Plan testing around three layers: unit tests for pure domain logic and schema parsing, component tests for reusable UI and feature flows, and a small number of device-level end-to-end checks for navigation and critical modules.
- Rationale: This gives confidence in architecture decisions without over-investing in brittle full-stack automation. It also aligns with the app’s goal of teaching flows such as auth, permissions, offline states, and module completion.
- Alternatives considered: End-to-end heavy coverage first; no automated tests until implementation stabilizes. Rejected because the first is expensive for a playground and the second weakens the learning artifact.
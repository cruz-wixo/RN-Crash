# Data Model: React Native CLI Learning Playground

## LearningModule

- **Purpose**: Represents a major learning area such as Authentication, Forms, Lists, Media, Notifications, Offline, or Release.
- **Fields**:
  - `id`: stable identifier
  - `slug`: route-safe module key
  - `title`: learner-facing module name
  - `summary`: short description shown in listings
  - `category`: `core`, `native`, `quality`, or `release`
  - `difficulty`: `intro`, `intermediate`, or `advanced`
  - `estimatedMinutes`: expected completion time
  - `prerequisiteModuleIds`: ordered prerequisite references
  - `taskIds`: ordered child task references
  - `completionRule`: completion strategy for the module
  - `isRepeatable`: whether the module can be replayed without reset
- **Relationships**:
  - One `LearningModule` has many `PracticeTask` items.
  - One `LearningModule` has many `ModuleProgressRecord` entries across users or attempts.
- **Validation Rules**:
  - `slug` must be unique.
  - `estimatedMinutes` must be greater than zero.
  - `prerequisiteModuleIds` must only reference existing modules.
- **State Transitions**:
  - `locked` -> `available` when prerequisites are complete.
  - `available` -> `in_progress` when the first task is started.
  - `in_progress` -> `completed` when the completion rule is satisfied.
  - `completed` -> `in_progress` when the learner explicitly restarts the module.

## PracticeTask

- **Purpose**: Represents one guided exercise inside a module.
- **Fields**:
  - `id`: stable identifier
  - `moduleId`: parent module reference
  - `title`: learner-facing task name
  - `instructions`: structured guidance text
  - `taskType`: `read`, `form`, `api`, `list`, `permission`, `media`, `location`, `notification`, `biometric`, `gesture`, `offline`, `lifecycle`, `performance`, or `release_step`
  - `successCriteria`: explicit completion conditions
  - `failureGuidance`: recovery copy for expected failure modes
  - `requiresCapability`: optional capability key
  - `isOptional`: whether the task contributes to completion
- **Relationships**:
  - Many `PracticeTask` items belong to one `LearningModule`.
  - One `PracticeTask` can produce many `ExerciseAttempt` records.
- **Validation Rules**:
  - `moduleId` must reference an existing module.
  - `successCriteria` cannot be empty.
  - `requiresCapability` must map to a supported `CapabilityState` when present.
- **State Transitions**:
  - `idle` -> `active` when started.
  - `active` -> `blocked` if a required capability is denied or unavailable.
  - `active` -> `completed` when success criteria are met.
  - `blocked` -> `active` when the learner resolves the blocker.

## ModuleProgressRecord

- **Purpose**: Stores durable learner progress for modules and tasks.
- **Fields**:
  - `moduleId`: module reference
  - `status`: `locked`, `available`, `in_progress`, `completed`
  - `completedTaskIds`: ordered completed task ids
  - `currentTaskId`: active task reference
  - `lastVisitedAt`: timestamp
  - `attemptCount`: number of module restarts or retries
  - `resumePayload`: persisted non-sensitive form or task state
- **Relationships**:
  - One progress record belongs to one `LearningModule`.
  - One progress record aggregates many `ExerciseAttempt` records.
- **Validation Rules**:
  - `completedTaskIds` must belong to the same module.
  - `currentTaskId` must be null or belong to the same module.
- **State Transitions**:
  - `available` -> `in_progress` when a task starts.
  - `in_progress` -> `completed` when required tasks are complete.
  - `completed` -> `in_progress` when the learner restarts.

## ExerciseAttempt

- **Purpose**: Captures the outcome of a single guided task execution.
- **Fields**:
  - `id`: stable identifier
  - `taskId`: task reference
  - `startedAt`: timestamp
  - `endedAt`: timestamp or null
  - `result`: `success`, `failure`, `cancelled`, `unsupported`, `interrupted`, or `pending_recovery`
  - `errorCode`: normalized error code when relevant
  - `notes`: learner-visible summary of outcome
- **Relationships**:
  - Many attempts belong to one `PracticeTask`.
- **Validation Rules**:
  - `endedAt` must be greater than or equal to `startedAt` when present.
  - `errorCode` is required for `failure` results.

## UserSession

- **Purpose**: Represents authenticated learner access and session continuity.
- **Fields**:
  - `accessToken`: secure token reference
  - `refreshToken`: secure token reference
  - `userId`: authenticated user identifier
  - `expiresAt`: session expiry timestamp
  - `status`: `anonymous`, `authenticated`, `expired`
- **Relationships**:
  - One session is associated with one current learner profile.
- **Validation Rules**:
  - Tokens must never be stored in non-sensitive storage.
  - `expiresAt` must exist for authenticated sessions.
- **State Transitions**:
  - `anonymous` -> `authenticated` on successful sign-in.
  - `authenticated` -> `expired` when refresh fails or expiry is reached.
  - `expired` -> `anonymous` after logout or reset.

## CapabilityState

- **Purpose**: Normalized availability and permission state for native capabilities.
- **Fields**:
  - `capability`: `camera`, `photo_library`, `location`, `notifications`, or `biometrics`
  - `availability`: `available`, `unavailable`, `restricted`
  - `permissionStatus`: `not_requested`, `granted`, `denied`, `blocked`, `limited`
  - `lastCheckedAt`: timestamp
- **Relationships**:
  - One capability state may gate many `PracticeTask` items.
- **Validation Rules**:
  - `permissionStatus` values must match capability-specific supported states.

## FeedItem

- **Purpose**: Represents paginated remote content used for API, list, and offline learning flows.
- **Fields**:
  - `id`: stable identifier
  - `title`: list title
  - `subtitle`: optional summary
  - `imageUrl`: optional media preview
  - `updatedAt`: freshness marker
  - `isSaved`: local learner bookmark state
- **Relationships**:
  - Feed items can be associated with list or detail tasks.
- **Validation Rules**:
  - `id` must be unique in the list domain.

## ReleaseChecklistItem

- **Purpose**: Represents one guided release-preparation step.
- **Fields**:
  - `id`: stable identifier
  - `platform`: `ios` or `android`
  - `title`: checkpoint name
  - `description`: instructions
  - `status`: `todo`, `in_progress`, `done`
  - `evidence`: optional learner-supplied confirmation
  - `sortOrder`: display order
- **Relationships**:
  - Many checklist items belong to the release module.
- **Validation Rules**:
  - `sortOrder` must be unique per platform.
- **State Transitions**:
  - `todo` -> `in_progress` when started.
  - `in_progress` -> `done` when confirmation is recorded.
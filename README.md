# RNCrash

RNCrash is a React Native CLI learning playground for deep mobile-study workflows. Phase 1 establishes the project foundation only: a TypeScript-first scaffold, iOS-first native baseline, source-folder structure, linting and formatting, absolute imports, and environment configuration scaffolding.

## Phase 1 Scope

- React Native CLI project scaffolded without Expo
- TypeScript project baseline
- iOS-first native project files in `ios/`
- Base `src/` structure for app, config, features, navigation, services, and shared code
- ESLint and Prettier configuration
- Absolute import support with the `@/` alias
- Environment configuration structure through `.env.example` and `src/config/env/`

## Not Included Yet

- Authentication
- Navigation flows
- API client integration
- Local or secure storage features
- Native capability labs

## Prerequisites

- Node.js 22.11 or newer
- npm 10 or newer
- Watchman
- Xcode and iOS Simulator
- Ruby and Bundler for CocoaPods

## Install Dependencies

```sh
npm install
bundle install
cd ios && bundle exec pod install && cd ..
```

## Run The App

Start Metro in one terminal:

```sh
npm start
```

Run the iOS app in a second terminal:

```sh
npm run ios
```

You can also open `ios/RNCrash.xcodeproj` in Xcode and run the `RNCrash` scheme directly.

## Quality Commands

```sh
npm run lint
npm run typecheck
npm test
```

## Project Structure

```text
src/
├── app/
├── config/
├── features/
├── navigation/
├── services/
└── shared/
```

## Environment Structure

Phase 1 adds `.env.example` and a typed config surface in `src/config/env/`. Runtime environment injection is intentionally deferred until the API and feature modules are implemented.

## Next Phase

The next implementation phase adds the shared foundational app shell described in `specs/001-rn-cli-playground/tasks.md`, including providers, shared status UI, the error model, learning-module seed content, and baseline render testing.

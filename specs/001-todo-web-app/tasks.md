---

description: "Dependency-ordered implementation tasks for the local todo web application"
---

# Tasks: Local Todo Web Application

**Input**: Design documents from `/specs/001-todo-web-app/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/ui.md`, `quickstart.md`

**Organization**: Tasks are grouped by prioritized user story so each increment can be implemented and validated independently.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the Vite browser application and development tooling.

- [X] T001 Create the Vite project metadata and scripts in `package.json`
- [X] T002 [P] Create the browser entry document and accessible todo form shell in `index.html`
- [X] T003 [P] Add Node/Vite artifacts and local environment exclusions in `.gitignore`
- [X] T004 [P] Create the frontend module and stylesheet files at `src/main.js`, `src/todo-store.js`, and `src/style.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Define shared data rules, persistence boundaries, and test infrastructure required by every story.

**⚠️ CRITICAL**: Complete this phase before user-story implementation.

- [X] T005 Implement Todo validation, normalization, ID creation, and ordered collection helpers in `src/todo-store.js`
- [X] T006 Implement localStorage load/save adapters, malformed-data fallback, and persistence error results in `src/todo-store.js`
- [X] T007 [P] Configure Vitest and browser-compatible test scripts in `package.json`
- [X] T008 [P] Add unit coverage for text limits, malformed records, ordering, and storage failure handling in `tests/todo-store.test.js`
- [X] T009 Define shared application state, DOM references, and user-facing status/error message regions in `src/main.js`

**Checkpoint**: Shared storage and validation behavior is testable; story work can proceed.

---

## Phase 3: User Story 1 - Add and View Todos (Priority: P1) 🎯 MVP

**Goal**: Let a user see all retained todos and add trimmed, active todos in creation order.

**Independent Test**: With empty storage, open the app, verify the empty state, add several distinct todos, reload, and verify every item remains visible in creation order with active state indicated.

### Implementation for User Story 1

- [X] T010 [P] [US1] Create the initial page layout, labels, empty-state container, and todo-list container in `index.html`
- [X] T011 [US1] Implement application startup loading and ordered list rendering in `src/main.js`
- [X] T012 [US1] Implement non-empty and 1–200-character add-form validation with trimmed text feedback in `src/main.js`
- [X] T013 [US1] Implement add submission to append exactly one active Todo and persist it through `src/todo-store.js` in `src/main.js`
- [X] T014 [US1] Render todo text, active state, and creation order with stable item IDs in `src/main.js`
- [X] T015 [US1] Add focused add/view and reload-retention tests in `tests/todo-store.test.js`

**Checkpoint**: User Story 1 works independently, including empty state, add validation, rendering, ordering, and reload retention.

---

## Phase 4: User Story 2 - Update Completion State (Priority: P2)

**Goal**: Allow users to mark a todo completed or active again, with state retained across reloads.

**Independent Test**: Add one todo, toggle it completed, reload and verify the completed state, then toggle it active and verify the active state is restored.

### Implementation for User Story 2

- [X] T016 [P] [US2] Add accessible checkbox and explicit completion-state text to each todo item in `src/main.js`
- [X] T017 [US2] Implement targeted completion toggling that preserves every other todo’s text, ID, and order in `src/main.js`
- [X] T018 [US2] Persist completion changes and surface a non-technical save warning when persistence fails in `src/main.js`
- [X] T019 [US2] Add non-color completion indicators, readable completed text, and keyboard-focus styling in `src/style.css`
- [X] T020 [US2] Add completion toggle and persistence coverage in `tests/todo-store.test.js`

**Checkpoint**: User Story 2 works independently and retains both completed and reactivated states.

---

## Phase 5: User Story 3 - Delete Todos (Priority: P3)

**Goal**: Allow users to delete exactly one selected todo and return to the empty state when the final item is removed.

**Independent Test**: Create two todos, delete one, verify the other is unchanged, reload and verify the deleted item stays absent, then delete the final item and verify the empty state.

### Implementation for User Story 3

- [X] T021 [P] [US3] Add a clearly labeled, keyboard-usable Delete button associated with each todo in `src/main.js`
- [X] T022 [US3] Implement targeted deletion without changing remaining descriptions, states, or order in `src/main.js`
- [X] T023 [US3] Persist deletions, rerender the list immediately, and restore the empty-list message when no todos remain in `src/main.js`
- [X] T024 [US3] Add delete control layout and responsive long-text handling in `src/style.css`
- [X] T025 [US3] Add deletion and reload-absence coverage in `tests/todo-store.test.js`

**Checkpoint**: All three core todo actions work independently and the list remains usable after deleting every item.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validate accessibility, responsiveness, documentation, and release readiness across all stories.

- [X] T026 [P] Implement clean responsive layout for 320px, 768px, and 1440px viewports in `src/style.css`
- [X] T027 [P] Add non-technical load/save failure messaging and current-visit recovery behavior in `src/main.js`
- [X] T028 [P] Document local setup, scripts, storage scope, and supported behavior in `README.md`
- [X] T029 Run the automated Vitest suite and production build using scripts in `package.json`
- [X] T030 Execute every browser scenario, retention cycle, keyboard interaction, and viewport check in `quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T002–T004 can proceed in parallel after T001 establishes project metadata.
- **Foundational (Phase 2)**: Depends on Phase 1; T005–T009 establish shared behavior before story work.
- **User Stories (Phases 3–5)**: Depend on Phase 2. Stories can proceed in parallel after the foundation, subject to shared-file coordination in `src/main.js` and `src/style.css`.
- **Polish (Phase 6)**: Depends on the stories selected for release.

### User Story Dependencies

- **US1 (P1)**: Depends only on Phase 2 and is the MVP.
- **US2 (P2)**: Depends on the shared Todo model and rendering from Phase 2/US1; it should preserve US1 behavior.
- **US3 (P3)**: Depends on the shared Todo model and rendered item IDs from Phase 2/US1; it should preserve US1 and US2 behavior.

### Within Each User Story

- Build or extend rendering before wiring the interaction that uses it.
- Update the store before connecting persistence and UI feedback.
- Run story-specific tests and the independent test criterion before advancing to the next priority.

## Parallel Opportunities

- Phase 1: T002, T003, and T004 can run in parallel once T001 is complete.
- Phase 2: T007 and T008 can run in parallel with the application-state setup in T009 after the store contract in T005–T006 is agreed.
- US1: T010 can proceed in parallel with the store-focused work in T012–T014 when the DOM contract is stable.
- US2: T016 and T019 can run in parallel; T017–T018 then connect the controls to persistence.
- US3: T021 and T024 can run in parallel; T022–T023 then connect deletion to rendering and persistence.
- Across stories: Separate contributors can work on US2 and US3 after US1’s DOM and store contracts are stable, with coordination required for shared files.

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2.
2. Complete Phase 3 for add, view, validation, ordering, and retention.
3. Validate the US1 independent test.
4. Demo or release the add/view MVP before adding completion and deletion.

### Incremental Delivery

1. Add US2 and validate completion/reactivation retention without regressing US1.
2. Add US3 and validate targeted deletion, empty state, and reload absence.
3. Complete Phase 6 for responsive, accessible, failure-state, and documentation quality.

## Notes

- Every task uses the required `- [ ] T###` checklist format.
- `[P]` marks work that can proceed in parallel without depending on incomplete work in another task.
- `[US1]`, `[US2]`, and `[US3]` map directly to the prioritized stories in `spec.md`.
- Tests are included because the implementation plan specifies Vitest unit coverage and `quickstart.md` defines automated checks.

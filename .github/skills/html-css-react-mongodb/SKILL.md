---
name: HTML CSS React MongoDB Feature Workflow
description: Plan, implement, validate, and ship full-stack features using HTML/CSS + React frontend and MongoDB-backed Node/Express APIs.
---

# HTML CSS React MongoDB Feature Workflow

Use this skill when implementing or updating a feature that touches UI, client logic, API routes/controllers, or MongoDB models.

## Expected Outcome

Produce a complete feature with:
- A usable and responsive UI
- Working React state and API integration
- Backend route/controller/model support
- MongoDB persistence and validation
- Basic verification steps and regression checks

## Inputs To Gather First

Collect these details before coding:
- User story and acceptance criteria
- Affected role: CUSTOMER, AGENT, or both
- Data fields to store in MongoDB
- API contract changes (request/response shape)
- Edge cases and failure states

If details are missing, ask concise clarifying questions before implementation.

## Workflow

### 1. Understand Existing Structure

Inspect current frontend/backend boundaries:
- Frontend: page, components, context, and API layer
- Backend: routes, controllers, middleware, models
- Existing business rules to preserve

Map where the feature belongs before changing code.

### 2. Design Data + API First

Define data model and API behavior early:
- MongoDB model fields, defaults, validation, indexes
- Controller logic and authorization checks
- Route paths and HTTP verbs
- Success and error response shape

Decision point:
- If data schema changes, update model and migration strategy first.
- If behavior-only change, keep schema stable and adjust controller logic.

### 3. Implement Backend

Implement in this order:
- Model changes
- Controller logic
- Route wiring
- Middleware enforcement (auth/role) where required

Backend quality checks:
- Input validation and defensive checks
- Correct role restrictions
- Consistent status codes/messages
- No business-rule regressions

### 4. Implement React UI + Client Logic

Implement in this order:
- API client function(s)
- Page/container data flow
- Presentational component updates
- Loading, empty, success, and error states

HTML/CSS quality checks:
- Semantic structure for forms/tables/actions
- Responsive behavior for mobile and desktop
- Clear visual hierarchy and actionable feedback
- Accessible labels and button text

### 5. Connect and Verify End-to-End

Validate full flow:
- UI action sends correct request payload
- API returns expected shape
- UI renders updated state
- MongoDB document reflects expected change

Decision point:
- If backend passes but UI fails, inspect API contract mismatch first.
- If UI passes but persistence fails, inspect model validation and controller save path.

### 6. Regression Check

Re-test related flows that could break:
- Login/auth state
- Role-specific access paths
- Existing dashboard actions
- Existing ticket lifecycle constraints

### 7. Final Review Checklist

Only finish when all are true:
- Acceptance criteria met
- No new lint/compile errors in changed files
- Error handling added for expected failure modes
- Existing business rules still enforced
- Changes are scoped and minimal

## Output Format For Responses

When reporting work:
- Start with what was implemented
- List changed files and why each changed
- Provide quick verification summary
- Note any limitations or follow-up tasks

## Repo-Specific Guidance

For this workspace:
- Keep frontend API calls centralized in src/api
- Keep auth/role logic in middleware and protected routes
- Preserve one-time reassignment business rule unless explicitly asked to change it
- Favor small focused edits over broad refactors

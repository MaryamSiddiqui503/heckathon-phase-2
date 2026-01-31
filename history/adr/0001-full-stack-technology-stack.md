# ADR-0001: Full-Stack Technology Stack

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "Frontend Stack" not separate ADRs for framework, styling, deployment).

- **Status:** Accepted
- **Date:** 2026-01-31
- **Feature:** 001-todo-crud
- **Context:** Need to select a technology stack for implementing a full-stack todo web application that follows the project constitution requirements while providing good developer experience and maintainability.

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

- Backend Framework: FastAPI (Python 3.11)
- ORM: SQLModel
- Frontend Framework: Next.js App Router (TypeScript)
- Frontend Styling: TailwindCSS
- Testing: pytest (backend), Jest/React Testing Library (frontend)
- Target Platform: Web application (cross-platform)

<!-- For technology stacks, list all components:
     - Framework: Next.js 14 (App Router)
     - Styling: Tailwind CSS v3
     - Deployment: Vercel
     - State Management: React Context (start simple)
-->

## Consequences

### Positive

- Excellent developer experience with hot-reloading and integrated tooling
- Strong type safety with TypeScript on frontend and Pydantic models on backend
- Robust ecosystem with extensive community support
- Built-in optimizations for performance (Next.js SSR, FastAPI async)
- Good separation of concerns between frontend and backend
- Strong validation and error handling capabilities

### Negative

- Learning curve for team members unfamiliar with these technologies
- Potential vendor lock-in to certain platform-specific features
- Increased complexity compared to simpler solutions
- Dependency on third-party libraries and frameworks
- Bundle size considerations for frontend

## Alternatives Considered

Alternative Stack A: Flask/Django + React with Create React App + traditional CSS
- Why rejected: Less modern, slower development experience, less integrated tooling

Alternative Stack B: Express.js + React + traditional CSS
- Why rejected: Not meeting constitution requirements (FastAPI required for backend)

Alternative Stack C: Django + HTMX
- Why rejected: Would not meet frontend requirements in constitution (Next.js + React required)

## References

- Feature Spec: specs/001-todo-crud/spec.md
- Implementation Plan: specs/001-todo-crud/plan.md
- Related ADRs: None
- Evaluator Evidence: specs/001-todo-crud/research.md

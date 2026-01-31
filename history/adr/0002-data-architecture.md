# ADR-0002: Data Architecture

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "Frontend Stack" not separate ADRs for framework, styling, deployment).

- **Status:** Accepted
- **Date:** 2026-01-31
- **Feature:** 001-todo-crud
- **Context:** Need to select a database solution and ORM that aligns with the project constitution requirements while providing good performance, type safety, and maintainability for the todo application.

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

- Database: PostgreSQL via Neon
- ORM: SQLModel
- Database Driver: asyncpg (async PostgreSQL driver)
- Connection Pooling: Built-in FastAPI/SQLAlchemy connection pooling
- Migration Tool: Alembic
- Validation: Pydantic models integrated with SQLModel

<!-- For technology stacks, list all components:
     - Framework: Next.js 14 (App Router)
     - Styling: Tailwind CSS v3
     - Deployment: Vercel
     - State Management: React Context (start simple)
-->

## Consequences

### Positive

- Strong type safety with SQLModel's integration of Pydantic and SQLAlchemy
- Excellent performance with PostgreSQL and asyncpg
- Robust migration capabilities with Alembic
- ACID compliance and complex query support with PostgreSQL
- Good scalability characteristics
- Neon provides serverless PostgreSQL with instant provisioning
- Integrated validation through Pydantic models

### Negative

- PostgreSQL may be overkill for simple applications
- Learning curve for SQLModel if team is unfamiliar
- More complex setup compared to NoSQL alternatives
- Potential costs with Neon's pricing model
- Async/await complexity in some scenarios

## Alternatives Considered

Alternative Stack A: SQLite + SQLAlchemy
- Why rejected: Limited scalability, not suitable for production deployments with concurrent users

Alternative Stack B: MongoDB + PyMongo
- Why rejected: Doesn't meet constitution requirements (PostgreSQL + SQLModel required)

Alternative Stack C: PostgreSQL + SQLAlchemy + Pydantic (separate)
- Why rejected: Would require more boilerplate code; SQLModel provides better integration

## References

- Feature Spec: specs/001-todo-crud/spec.md
- Implementation Plan: specs/001-todo-crud/plan.md
- Related ADRs: ADR-0001 (Full-Stack Technology Stack)
- Evaluator Evidence: specs/001-todo-crud/research.md

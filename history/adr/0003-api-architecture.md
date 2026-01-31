# ADR-0003: API Architecture

> **Scope**: Document decision clusters, not individual technology choices. Group related decisions that work together (e.g., "Frontend Stack" not separate ADRs for framework, styling, deployment).

- **Status:** Accepted
- **Date:** 2026-01-31
- **Feature:** 001-todo-crud
- **Context:** Need to define the API architecture pattern that aligns with the project constitution requirements while providing good interoperability, maintainability, and performance for the todo application.

<!-- Significance checklist (ALL must be true to justify this ADR)
     1) Impact: Long-term consequence for architecture/platform/security?
     2) Alternatives: Multiple viable options considered with tradeoffs?
     3) Scope: Cross-cutting concern (not an isolated detail)?
     If any are false, prefer capturing as a PHR note instead of an ADR. -->

## Decision

- API Style: REST (Representational State Transfer)
- HTTP Methods: Standard CRUD operations (GET, POST, PUT, DELETE)
- Status Codes: Standard HTTP status codes
- Content Type: JSON
- Endpoint Structure: Resource-based URLs (e.g., /tasks, /tasks/{id})
- Authentication: Not implemented in initial version (future consideration)
- Validation: Request/response validation using Pydantic models
- Error Handling: Consistent error response format

<!-- For technology stacks, list all components:
     - Framework: Next.js 14 (App Router)
     - Styling: Tailwind CSS v3
     - Deployment: Vercel
     - State Management: React Context (start simple)
-->

## Consequences

### Positive

- Simple and widely understood architecture pattern
- Good tooling and documentation support
- Easy to test and debug
- Natural mapping to CRUD operations
- Caching benefits with HTTP headers
- Clear separation between client and server
- Standard HTTP semantics for consistency

### Negative

- May require more endpoints compared to GraphQL
- Less flexible than GraphQL for complex queries
- Potential over-fetching/under-fetching challenges
- Multiple round trips for related resources
- Versioning challenges for breaking changes
- Less efficient for mobile applications with limited bandwidth

## Alternatives Considered

Alternative Stack A: GraphQL API
- Why rejected: Doesn't meet constitution requirements (REST API required by constitution)

Alternative Stack B: RPC-style API
- Why rejected: Less standardized, more difficult to document and consume

Alternative Stack C: gRPC API
- Why rejected: Would require more complex client-side implementation, not ideal for web frontend

## References

- Feature Spec: specs/001-todo-crud/spec.md
- Implementation Plan: specs/001-todo-crud/plan.md
- Related ADRs: ADR-0001 (Full-Stack Technology Stack)
- Evaluator Evidence: specs/001-todo-crud/research.md

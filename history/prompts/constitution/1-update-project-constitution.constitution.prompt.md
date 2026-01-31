---
id: 1
title: "update-project-constitution"
stage: "constitution"
date_iso: "2026-01-31"
surface: "agent"
model: "claude-sonnet-4-5-20250929"
feature: "none"
branch: "master"
user: "user"
command: "/sp.constitution"
labels: ["constitution", "setup", "todo-app"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml: |
  - .specify/memory/constitution.md
tests_yaml: |
  - none
outcome: "Successfully updated the project constitution with specific requirements for the Todo Web Application, including technology stack constraints, UI/UX standards, and development workflow."
evaluation: "The constitution now contains all required principles and constraints for the Todo Web Application project, following the Spec-Driven Development methodology."
---

# Prompt
```
You are an AI engineering agent building a production‑quality Todo Web Application.

Core Rules

Follow Spec‑Driven Development strictly

Do NOT skip steps

Do NOT add features outside the specs

Frontend and backend must be fully separated

Use environment variables for secrets

Generate .env.example automatically

UI Rules (Locked 🔒)

Use only 4 colors:

Light Blue (primary actions)

Half‑White (background)

Light Brown (cards / borders)

Light Green (success / completed)

UI must be:

Responsive (mobile, tablet, desktop)

Clean, minimal, modern

No dark mode

No flashy gradients

Backend Rules

FastAPI only

REST API only (no GraphQL)

SQLModel for ORM

PostgreSQL via Neon

Validation required

Frontend Rules

Next.js App Router

Functional components only

TailwindCSS for styling

Reusable components
```

# Response
The project constitution has been successfully updated with all the specified requirements for the Todo Web Application. The new constitution includes:

- Six core principles covering Spec-Driven Development compliance, frontend-backend separation, UI color palette constraints, UI/UX standards, backend technology stack, and frontend technology stack
- Additional constraints for security, performance, and code quality
- Development workflow guidelines
- Governance rules

The constitution is now ready to guide the development of the Todo Web Application project according to the specified requirements.
# Turbo Repo Demo - Mini Monorepo MVP

A demonstration monorepo showcasing **Turborepo**, **trunk-based development**, and **feature flag-based migrations** with a simple Todo application.

## Architecture

```
turbo-repo-demo/
├─ packages/
│  └─ todo-domain/           # Shared types & business logic
├─ services/
│  └─ todo-api/              # Express + TypeScript REST API
├─ apps/
│  └─ hosts/
│     └─ demo-todo/          # React + Vite frontend
├─ .github/
│  └─ workflows/
│     └─ ci.yml              # CI/CD pipeline
├─ turbo.json                # Turborepo configuration
├─ tsconfig.base.json        # Shared TypeScript config
└─ package.json              # Root workspace config
```

## Overview

This mini monorepo demonstrates:

- **Shared domain model** (`@nokkel/todo-domain`) used by both backend and frontend
- **Feature flag-driven migrations** to safely evolve domain models
- **Turborepo** for incremental builds and caching
- **Trunk-based development** on the main branch
- **GitHub Actions CI/CD** for automated testing and Docker image publishing
- **Build artifacts** (TypeScript dist) → **deployment artifacts** (Docker images tagged with Git SHA)

## Key Components

### 1. `packages/todo-domain`
Shared package containing:
- TypeScript types (`Todo`, `TodoId`)
- Business logic (`createTodo`, `toggleTodo`)
- Domain validation rules

Used by both the backend API and frontend app.

### 2. `services/todo-api`
Express REST API with:
- `GET /todos` - List all todos
- `POST /todos` - Create a new todo
- `POST /todos/:id/toggle` - Toggle completion status
- Feature flags for controlled rollouts (e.g., `TODO_DUE_DATE_ENABLED`)

### 3. `apps/hosts/demo-todo`
React + Vite frontend that:
- Fetches and displays todos from the API
- Allows creating and toggling todos
- Demonstrates consuming the shared domain package

## Getting Started

### Prerequisites
- Node.js 20+
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd turbo-repo-demo

# Install dependencies
npm install

# Build all packages
npm run build
```

### Development

Run all services in parallel:

```bash
npm run dev
```

This starts:
- **Backend API** at `http://localhost:4000`
- **Frontend** at `http://localhost:5173`

### Individual Commands

```bash
# Build all packages
npm run build

# Run tests
npm run test

# Run linting
npm run lint

# Build specific package
npx turbo run build --filter=@nokkel/todo-domain
```

## Migration Workflow Demo

### Scenario: Adding a `dueDate` field

This demonstrates how to evolve the domain model safely:

1. **Update domain model** in `packages/todo-domain`
   - Add optional `dueDate?: string` to `Todo` interface
   - Update `createTodo()` to accept `dueDate` parameter

2. **Add feature flag** in backend (`services/todo-api`)
   - Set `TODO_DUE_DATE_ENABLED` environment variable
   - Conditionally use new field based on flag

3. **Update frontend** (`apps/hosts/demo-todo`)
   - Add date input for `dueDate`
   - Display due dates in todo list

4. **Rollout strategy**
   - Deploy with flag `OFF` → verify no breaking changes
   - Enable flag in staging → test new functionality
   - Enable in production → gradual rollout

### Testing the Migration Locally

```bash
# Terminal 1: Run API with feature flag enabled
cd services/todo-api
TODO_DUE_DATE_ENABLED=true npm run dev

# Terminal 2: Run frontend
cd apps/hosts/demo-todo
VITE_API_URL=http://localhost:4000 npm run dev
```

## CI/CD Pipeline

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push:

1. **Build & Test** - Runs `npm run build` and `npm run test` for all packages
2. **Docker Publish** (main branch only) - Builds and publishes `todo-api` Docker image to GHCR
   - Tagged with Git SHA: `ghcr.io/<org>/todo-api:<sha>`
   - Tagged with `latest`: `ghcr.io/<org>/todo-api:latest`

## Deployment Strategy

1. **Build Artifacts**: TypeScript compiled to `dist/` directories
2. **Deployment Artifacts**: Docker images tagged with commit SHA
3. **Environment Promotion**:
   - Staging: Uses image with specific SHA from latest merge
   - Production: Manually promoted to specific SHA after verification

## Turborepo Benefits

- **Incremental builds**: Only rebuilds changed packages
- **Dependency-aware**: Builds packages in correct order
- **Caching**: Shares build cache across CI and local development
- **Parallel execution**: Runs tasks concurrently when possible

## Project Structure Rationale

This mini architecture mirrors real-world monorepo patterns:

- `packages/*` - Shared libraries and domain models
- `services/*` - Backend services and APIs
- `apps/hosts/*` - Frontend applications
- Root-level tooling configuration shared across all workspaces

## Next Steps

Potential enhancements to explore:

- [ ] Add a second service (e.g., `analytics-api`) to demonstrate multi-service coordination
- [ ] Deploy frontend to GitHub Pages automatically
- [ ] Add integration tests that span frontend + backend
- [ ] Implement changelog generation based on conventional commits
- [ ] Add performance monitoring for Turborepo cache hit rates

## Learn More

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Trunk Based Development](https://trunkbaseddevelopment.com/)
- [Feature Flags Best Practices](https://martinfowler.com/articles/feature-toggles.html)

## License

MIT

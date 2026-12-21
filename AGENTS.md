# SIPEKANTO BEK GODANG — Project Rules for AI Agents

> **Permanent project rules** — applies to every session, every agent, every change.  
> Derived from actual codebase conventions (Laravel 11, Octane FrankenPHP, Inertia Vue 3, Pest, Spatie Permission).

---

## 1. Mandatory Subagent Orchestration

**Every change request** (`feature`, `bugfix`, `refactor`, `update`) **must** be decomposed into subagents:

| Subagent Role | Responsibility | Must Follow |
|---------------|----------------|-------------|
| **Architecture & Database** | Schema, migrations, models, relationships, seeders, factories | Laravel Boost `laravel-best-practices`, `octane-development` |
| **Backend / Laravel** | Controllers, FormRequests, Policies, Services, Middleware, Routes | `laravel-best-practices`, `testing-best-practices` |
| **Frontend / UI** | Vue pages, Components, Layouts, Types, Inertia props | `inertia-vue-development`, `tailwindcss-development` |
| **Testing** | Feature/Unit tests, Pest, factories, regression coverage | `testing-best-practices` |

**Orchestrator (main agent)** coordinates, merges, and runs final verification.  
**No subagent may invent** routes, tables, helpers, or files not grounded in existing codebase.

---

## 2. Mandatory Independent Review Subagent

After all implementation subagents complete:

1. **Spawn a dedicated Reviewer subagent** (fresh context, no prior task knowledge).
2. Reviewer must:
   - Read all changed files
   - Run `php artisan test --compact` (full suite or filtered to touched areas)
   - Run `vendor/bin/pint --format agent --test` (style check)
   - Run `php artisan migrate:fresh --seed --no-interaction` (DB integrity)
   - Check for: N+1 queries, missing eager loads, Octane state leaks, Inertia v1 compatibility, Spatie middleware correctness, XSS vectors, mass-assignment gaps
3. If **any error/regression found** → return to implementing subagent with specific fix instructions → repeat review until clean.
4. Only when reviewer reports **zero errors** is the work considered done.

---

## 3. Anti-Hallucination & Grounding Rules

| Rule | Enforcement |
|------|-------------|
| **Read before write** | Never edit a file without `read_file` first. Never assume a symbol exists — `search_files` or `read_file` to confirm. |
| **No fabricated output** | Never claim "tests pass" or "build succeeds" without actual terminal output. If a command fails, report the failure honestly. |
| **No invented APIs** | Only use classes, methods, routes, config keys that exist in the codebase. Check `composer.json`, `routes/web.php`, `app/` before assuming. |
| **Cite evidence** | Every claim about codebase behavior must reference a file:line or command output. |
| **Boost skills are law** | Active skills (`laravel-best-practices`, `testing-best-practices`, `octane-development`, `inertia-vue-development`, `tailwindcss-development`) define the allowed patterns. Deviations require explicit user approval. |

---

## 4. Project-Specific Conventions (Grounded in Codebase)

### Backend (Laravel)
- **Validation**: Always FormRequest (`app/Http/Requests/*.php`) — 9 files, zero inline validation.
- **Controllers**: Resource methods + custom actions; return `Inertia::render()` with typed props.
- **Models**: UUID in `creating` boot; `$casts` property (array); `$fillable` whitelist; explicit FK in migrations (`cascadeOnDelete` / `restrictOnDelete`).
- **Middleware**: Alias in `Kernel.php`; Spatie role middleware = `\Spatie\Permission\Middleware\RoleMiddleware::class` (singular `Middleware`).
- **File uploads**: Private storage only (`Storage::disk('private')`); stream download via controller; MIME/size validation in FormRequest.
- **Octane**: FrankenPHP default; no custom scoped bindings yet — any new service holding request state must use `$this->app->scoped()`.
- **Transactions**: `DB::transaction()` with `lockForUpdate()` on contested rows; rollback deletes stored files.

### Frontend (Inertia + Vue 3 + TS)
- **Pages**: `resources/js/Pages/**/*.vue` — single root element; `<script setup lang="ts">`.
- **Navigation**: `<Link>` from `@inertiajs/vue3` — never `<a href>` for internal routes.
- **Forms**: `router.post/put/patch` with `onFinish`/`onError`; `@submit.prevent`.
- **Types**: Shared types in `presentation.ts` per feature (e.g., `Pengajuan/presentation.ts`).
- **Components**: Reusable UI in `Components/ui/` (BaseInput, BaseModal, BaseTable, etc.); feature partials in `Pages/Feature/Partials/`.
- **Inertia v1 only** — no deferred props, `<Form>`, prefetching, polling, infinite scroll.

### Database
- **Migrations**: Anonymous classes; all FK explicit; pivot `persyaratan_has_jenis_surat` with timestamps.
- **Seeders**: Dependency order — Role → JenisForm → Persyaratan → JenisSurat (sync pivot) → User.
- **Factories**: One per model; `fake()->unique()` for unique fields; relations via `Factory()` helper.

### Testing
- **Framework**: Pest (feature tests primary).
- **Coverage**: Every decision branch + high-value failure modes (auth, validation, authorization, duplicate prevention, status workflow).
- **Data**: Factories + seeders; `RefreshDatabase` trait.
- **Key test files**: `FlowRegressionTest.php`, `SuratPengajuanTest.php`, `ProfileTest.php`, `PublicPortalTest.php`, `Auth/*`.

---

## 5. Verification Checklist (Reviewer Must Run)

```bash
# 1. Style
vendor/bin/pint --format agent --test

# 2. Tests (full or filtered)
php artisan test --compact

# 3. Database integrity
php artisan migrate:fresh --seed --no-interaction

# 4. Octane-specific (if backend changed)
# - No request state in singletons/static
# - No $_GET/$_POST/$_SERVER usage
# - Scoped bindings for per-request services

# 5. Inertia v1 compliance (if frontend changed)
# - No v2 features used
# - Single root element in Vue components
# - <Link> used for navigation

# 6. Spatie Permission
# - role middleware resolves correctly
# - Gates/policies checked in controllers
```

---

## 6. Workflow Summary

```
User Request
    │
    ├─► Orchestrator reads relevant files (grounding)
    │
    ├─► Spawn subagents (Arch/DB, Backend, Frontend, Test) in parallel
    │       │
    │       ├─ Each follows Boost skills + project conventions
    │       ├─ Each writes only real, verified changes
    │       └─ Each returns file list + verification output
    │
    ├─► Orchestrator merges, runs quick sanity (pint, route:list)
    │
    └─► Spawn INDEPENDENT Reviewer subagent
            │
            ├─ Runs full verification checklist
            ├─ If errors → return to implementer with specifics
            └─ If clean → report success with evidence
```

---

## 7. Escalation

If a subagent cannot complete due to:
- Missing dependency / package not installed
- Ambiguous requirement
- Conflict between Boost skills and project reality

**Stop and ask the user** — never guess or work around.

---

*This document is the single source of truth for agent behavior on this project. Update it only when conventions materially change (new pattern adopted, stack upgrade, structural refactor).*
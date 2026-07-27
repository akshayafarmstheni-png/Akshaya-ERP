# Current Project Audit

Audit date: 2026-07-27

Scope: `C:\Users\Dhinesh\Akshaya-AI`

This audit is read-only except for this report. The repository already had many modified and untracked files before the report was created.

## Current Architecture

The project is a CommonJS Node.js API using Express and MongoDB/Mongoose.

Runtime entry:

- `server.js` loads `.env`, imports `src/app`, connects MongoDB through `src/config/database.js`, then starts an HTTP server.
- `src/app.js` configures Express middleware: `helmet`, `cors`, `hpp`, `compression`, `cookie-parser`, `morgan`, JSON/body parsing, `/health`, `/api/v1`, and final error middleware.
- `src/routes/index.js` mounts `src/routes/moduleRoutes.js`, then exposes `/health`, `/version`, and `/`.
- `src/routes/moduleRoutes.js` mounts only selected entries from `src/modules`.

Main source folders:

- `src/Core`: base repository, service, controller, router, middleware, errors, logger, responses, constants, utils.
- `src/modules`: business modules with model/repository/service/controller/routes files.
- `src/middleware`: actual middleware implementations.
- `src/middlewares`: compatibility re-export folder used by current imports.
- `src/models`: older/global models.
- `src/routes`, `src/controllers`, `src/services`: older Zoho-style route/controller/service stack.
- Root-level scripts: older Zoho CRM helper scripts.

## Working Components

- `package.json` has a coherent backend dependency set for Express, Mongoose, JWT, security middleware, logging, validation, uploads, cron, OpenAI, and XLSX.
- `npm install --dry-run` completed successfully and reported dependencies up to date.
- `server.js` has a clear startup flow and catches MongoDB startup failures.
- `src/app.js` applies several baseline production middleware pieces: `helmet`, `cors`, `hpp`, `compression`, `cookie-parser`, request logging, JSON parsing.
- `src/config/database.js` centralizes MongoDB connection via `MONGODB_URI`.
- Most essential CRM/ERP modules have model/repository/service/controller/routes files.
- The newer module pattern is consistent in many modules: `module.model.js`, `module.repository.js`, `module.service.js`, `module.controller.js`, `module.routes.js`, `index.js`.
- `src/Core/repository/BaseRepository.real.js`, `src/Core/service/BaseService.real.js`, `src/Core/controller/BaseController.real.js`, and `src/Core/router/BaseCrudRouter.real.js` provide a reusable CRUD foundation.
- `src/middlewares/*` re-exports from `src/middleware/*`, which keeps current route imports from failing solely due to the plural folder name.
- Validation files exist for many modules and use Joi.

## Broken Components

- Simple runtime import probes such as `require('./src/app')`, `require('./src/routes/moduleRoutes')`, `require('./src/modules/auth')`, and even package imports such as `require('express')` did not exit within the command timeout. Local startup diagnostics are not clean, and `npm run dev` cannot be considered verified.
- `src/modules/auth/auth.service.js` is a stub. It returns passwords, refresh tokens, and request data instead of creating users, hashing passwords, validating credentials, issuing JWTs, storing refresh tokens, or changing passwords.
- `src/modules/auth/auth.controller.js` assumes real auth behavior exists, but the service does not implement it.
- `src/modules/users/user.model.js` defines `role` as a plain `String`, but RBAC expects `req.user.role` to be a Role ObjectId and calls `Role.findById(req.user.role)`.
- There are duplicate `User`, `Role`, and `Permission` model definitions in `src/models` and `src/modules/*`. Loading both sets in one process can create Mongoose model conflicts or schema mismatches.
- `src/models/Permission..js` has a double-dot filename and is inconsistent with normal imports.
- `BaseService` exposes `search` and `distinct`, but `BaseRepository.real.js` does not implement `search` or `distinct`.
- `BaseController.findAll(req.query)` passes query params as the filter argument, not as repository options, so pagination/sort/query behavior is likely wrong for base CRUD routes.
- `BaseCrudRouter.real.js` is implemented as a class factory, but `src/modules/users/user.routes.js` exports `BaseCrudRouter(userController)` without calling `.getRouter()`. The module route mount will receive an object, not an Express router function.
- Many controllers expose route handlers as class methods without binding. If those methods use `this`, Express will call them with the wrong context.
- `src/shared/index.js` requires `../core`, but the folder on disk is `src/Core`. This will break on case-sensitive systems.
- README text has mojibake characters, suggesting encoding drift.

## Missing Files

Old route files reference controllers that do not exist:

- `src/controllers/dealController.js`
- `src/controllers/vendorController.js`
- `src/controllers/quoteController.js`
- `src/controllers/productController.js`
- `src/controllers/invoiceController.js`
- `src/controllers/purchaseOrderController.js`
- `src/controllers/salesOrderController.js`

Modules referenced by config/model references but not implemented as full modules:

- `deals`
- `quotes`
- `vendors`
- `events`
- `calls`
- `meetings`
- `notes`
- `attachments`
- `categories`
- `brands`
- `units`
- `opportunities`
- `shifts`
- `salaryStructures`
- `purchaseRequisition`

Missing project hardening files:

- No test framework configuration.
- No integration test setup.
- No lint config was found for ESLint 9 flat config.
- No environment example file with safe placeholder values.
- No API documentation/OpenAPI collection.
- No production deployment/process documentation.

## Duplicate Files

Duplicate/old root scripts:

- `contacts.js`
- `createContact.js`
- `createLead.js`
- `crm.js`
- `deleteLead.js`
- `index.js`
- `searchLead.js`
- `updateLead.js`

Duplicate route/controller/service stacks:

- Old Zoho stack: `src/routes/*Routes.js`, `src/controllers/*Controller.js`, `src/services/*Service.js`.
- New module stack: `src/modules/*/*.routes.js`, `src/modules/*/*.controller.js`, `src/modules/*/*.service.js`.

Duplicate middleware folders:

- `src/middleware`
- `src/middlewares`

Duplicate core naming:

- `src/Core` imports are mostly `../../core/...`, relying on case-insensitive Windows behavior.

Duplicate base implementation shims:

- `BaseController.js` -> `BaseController.real.js`
- `BaseRepository.js` -> `BaseRepository.real.js`
- `BaseService.js` -> `BaseService.real.js`
- `BaseCrudRouter.js` -> `BaseCrudRouter.real.js`

Duplicate model definitions:

- `src/models/User.js`
- `src/models/user.model.js`
- `src/modules/users/user.model.js`
- `src/models/Role.js`
- `src/modules/roles/role.model.js`
- `src/models/Permission..js`
- `src/modules/permissions/permission.model.js`

Duplicate module-level aliases:

- `src/modules/batch/batch.controller.js` and `src/modules/batch/controller.js`
- `src/modules/batch/batch.model.js` and `src/modules/batch/model.js`
- `src/modules/batch/batch.repository.js` and `src/modules/batch/repository.js`
- `src/modules/batch/batch.routes.js` and `src/modules/batch/routes.js`
- `src/modules/batch/batch.service.js` and `src/modules/batch/service.js`
- `src/modules/batch/batch.validation.js` and `src/modules/batch/validation.js`
- `src/modules/batch/constants.js` and `src/modules/batch/constants/index.js`

## Security Risks

- `.env` exists locally with sensitive variable names, including MongoDB, JWT, OpenAI, and Zoho credentials. It is ignored by `.gitignore`, but must be verified as never committed.
- `index.js` contains a hard-coded Zoho client secret. This should be treated as compromised and rotated.
- `index.env` is tracked by Git and contains credential key names. It currently appears blank, but using `.env.example` would be safer and clearer.
- JWT middleware has a hard-coded fallback access secret: `akshaya_ai_access_secret_2026_change_this`.
- `src/auth/jwt.js` signs with undefined secrets if env config is missing; no startup validation fails fast.
- Auth service currently echoes passwords and refresh tokens in responses.
- Password hashing with `bcryptjs` is installed but not used in the current auth service.
- No rate limiter is registered in `src/app.js` even though `express-rate-limit` is installed.
- CORS is open with default settings.
- No centralized request validation middleware is connected.
- Error handlers may expose raw upstream errors or internal messages.
- No refresh-token rotation, revocation, or cookie policy is implemented.
- No audit logging is connected to sensitive operations.

## Dependency Problems

- `npm install --dry-run` completed.
- `npm ls --depth=0` timed out and did not produce a clean dependency tree.
- `npm -v` timed out in one probe, while `node -v` succeeded and reported `v24.18.0`.
- `package.json` requires Node `>=20.0.0`; current Node is newer than required.
- Express is `^5.2.1`; some middleware/route patterns may need Express 5 validation.
- ESLint is installed, but no `eslint.config.js` was found, so `npm run lint` may fail.
- `test` script intentionally exits 0 with "No tests configured"; it does not validate the project.
- `openai`, `axios`, and Zoho services are present, but old and new CRM access layers are not reconciled.

## Route Integration Problems

Mounted by `src/routes/moduleRoutes.js`:

- `auth`
- `users`
- `products`
- `inventory`
- `warehouse`
- `production`
- `batch`
- `mrp`
- `purchaseOrders`
- `salesOrders` from folder `sales-orders`
- `roles`
- `contacts`
- `leads`
- `company`
- `branches`
- `departments`
- `designations`
- `employees`
- `accounts`

Present but not mounted:

- `activities`
- `assets`
- `attendance`
- `bom`
- `delivery`
- `invoices`
- `leave`
- `payments`
- `payroll`
- `permissions`
- `projects`
- `tasks`
- `timesheets`

Old route files exist but are not mounted by `src/routes/index.js`:

- `accountRoutes.js`
- `contactRoutes.js`
- `dealRoutes.js`
- `invoiceRoutes.js`
- `leadRoutes.js`
- `productRoutes.js`
- `purchaseOrderRoutes.js`
- `quoteRoutes.js`
- `salesOrderRoutes.js`
- `vendorRoutes.js`

Route order risk:

- Many modules register `/:id` before literal routes like `/search/list`, `/dashboard/statistics`, `/reports/active`, `/number/:...`, `/code/:...`, `/sku/:...`. Express will match `/:id` first, so those literal routes can become unreachable.

Validation integration:

- Joi validation files exist for many modules, but route files do not import or use them as middleware.
- Several validation folders export `{}` only: accounts, auth, branches, company, contacts, departments, designations, employees, permissions, roles, users.

Naming inconsistencies:

- `sales-orders` folder but route key `salesOrders` and module index key `sales_orders`.
- `purchaseOrders` camelCase folder while most folders are plural lowercase.
- `src/Core` uppercase folder but imports use `../../core` lowercase.
- `middleware` and `middlewares` both exist.
- Global models use `User.js` and `user.model.js`.

## Recommended Target Structure

```text
src/
  app.js
  config/
    env.js
    database.js
    security.js
  core/
    controller/
    repository/
    service/
    router/
    middleware/
    errors/
    responses/
    logger/
  modules/
    auth/
    users/
    roles/
    permissions/
    accounts/
    contacts/
    leads/
    products/
    inventory/
    warehouses/
    sales-orders/
    purchase-orders/
    invoices/
    payments/
    production/
    bom/
    batches/
    mrp/
    employees/
    departments/
    designations/
    attendance/
    leave/
    payroll/
    projects/
    tasks/
    timesheets/
    assets/
    deliveries/
  routes/
    index.js
    moduleRoutes.js
  shared/
  tests/
docs/
  CURRENT_PROJECT_AUDIT.md
  API.md
.env.example
```

## Ordered Repair Plan

1. Freeze the current dirty worktree and decide which untracked files are intended source versus generated scaffolding.
2. Rotate the hard-coded Zoho secret found in `index.js` and remove all committed credentials or credential-like files.
3. Add environment validation at startup for `MONGODB_URI`, JWT secrets, token expiry values, and third-party credentials.
4. Normalize casing: rename `src/Core` to `src/core` or update every import to match the actual folder exactly.
5. Choose one middleware folder name and remove/repoint the compatibility duplicate after imports are fixed.
6. Choose one architecture path: keep module-based routes and retire the old Zoho route/controller/service files, or explicitly isolate Zoho sync as integrations.
7. Fix `BaseCrudRouter` usage so mounted modules export an Express router, especially `users`.
8. Implement missing `BaseRepository.search` and `BaseRepository.distinct`, or remove service methods that call them.
9. Implement real auth: registration, password hashing, login, refresh token verification/rotation, logout, profile, and change password.
10. Align `User.role` with RBAC: use `ObjectId ref: "Role"` or change RBAC to handle string roles consistently.
11. Consolidate `User`, `Role`, and `Permission` models into module-owned models and remove global duplicates.
12. Fix route ordering by registering literal/specific routes before `/:id`.
13. Add validation middleware and connect each module's Joi schemas to create/update/status routes.
14. Mount all intended modules in `moduleRoutes.js`, including permissions and ERP modules.
15. Remove or complete module references for missing entities such as vendors, units, brands, categories, opportunities, shifts, and salary structures.
16. Add centralized error classes and make middleware return production-safe error responses.
17. Add rate limiting, strict CORS config, request IDs, audit logging, and security headers tuned for production.
18. Add test framework and start with startup, auth, RBAC, and one representative CRUD module integration test.
19. Add API documentation and `.env.example`.
20. Verify on a clean clone with MongoDB running.

## Essential Modules Already Present

- Auth routes/controller exist, but service is stubbed.
- Users module exists, but route export and role model are mismatched.
- Roles and permissions modules exist, but permissions is not mounted.
- CRM: accounts, contacts, leads.
- Sales/finance: sales-orders, purchaseOrders, invoices, payments.
- Inventory/production: products, inventory, warehouse, production, batch, bom, mrp.
- HR/operations: company, branches, departments, designations, employees, attendance, leave, payroll, assets.
- Project work: projects, tasks, timesheets, activities, delivery.

## Essential Modules Still Missing

- Vendors/suppliers.
- Product categories, brands, and units.
- Deals/opportunities/quotes if CRM sales pipeline is required.
- Shifts and attendance policy.
- Salary structures/pay components.
- Purchase requisitions.
- Notifications workflow integration.
- Audit logging integration.
- File/document uploads connected to business entities.
- External integration modules for Zoho/OpenAI instead of root scripts.
- Test modules.

## Exact Commands Needed To Test The Project

Use these commands from `C:\Users\Dhinesh\Akshaya-AI`.

Install/verify dependencies:

```powershell
npm install
npm install --dry-run
npm ls --depth=0
```

Check runtime loading:

```powershell
node -e "require('./src/app'); console.log('app loaded')"
node -e "require('./src/routes/moduleRoutes'); console.log('module routes loaded')"
```

Run available scripts:

```powershell
npm run test
npm run lint
npm run dev
```

Start server directly:

```powershell
node server.js
```

Expected prerequisites before `npm run dev` or `node server.js`:

- MongoDB reachable through `MONGODB_URI`.
- `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` set.
- `JWT_ACCESS_EXPIRES` and `JWT_REFRESH_EXPIRES` set.
- Zoho/OpenAI keys set only if testing those integrations.

Current observed command results:

- `npm install --dry-run`: completed successfully and reported up to date.
- `node -v`: `v24.18.0`.
- `npm ls --depth=0`: timed out during audit.
- `node -e "require('./src/app')"`: timed out during audit.
- `node -e "require('./src/routes/moduleRoutes')"`: timed out after printing the first probe line.
- `npm run dev`: not run to completion because it starts a long-running server and requires a live MongoDB connection; based on import probes, it is not currently verified as successful.

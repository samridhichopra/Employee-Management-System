# API Documentation — Employee Management System

Base URL (local development): `http://localhost:5000/api`

All request/response bodies are JSON. Protected routes require:
```
Authorization: Bearer <accessToken>
```

Standard response envelope:
```json
{ "success": true, "message": "...", "data": { } }
```
Error envelope:
```json
{ "success": false, "message": "...", "errors": [ { "field": "email", "message": "..." } ] }
```

---
## Auth

### POST /auth/register
Public. Creates a new user account (default role `USER`).

Body:
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123" }
```
Response `201`:
```json
{ "success": true, "message": "Registration successful", "data": { "id": 2, "name": "Jane Doe", "email": "jane@example.com", "role": "USER" } }
```

### POST /auth/login
Public.
```json
{ "email": "jane@example.com", "password": "secret123" }
```
Response `200`:
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJ...",
    "refreshToken": "eyJ...",
    "user": { "id": 2, "name": "Jane Doe", "email": "jane@example.com", "role": "USER" }
  }
}
```

### POST /auth/refresh
Public. Issues a new access token from a valid refresh token.
```json
{ "refreshToken": "eyJ..." }
```

### POST /auth/logout
Protected. Invalidates the stored refresh token (server-side session end).

### GET /auth/me
Protected. Returns the currently authenticated user.

---
## Employees

All routes protected (`Authorization` header required). Write operations (`POST`, `PUT`, `DELETE`) require role `ADMIN`.

### GET /employees
Query params (all optional):
| Param | Type | Description |
|---|---|---|
| `search` | string | Matches first name, last name, email, designation |
| `department_id` | int | Filter by department |
| `status` | `ACTIVE`\|`INACTIVE` | Filter by status |
| `sortBy` | `first_name`\|`last_name`\|`salary`\|`date_of_joining`\|`created_at` | Sort column |
| `sortOrder` | `ASC`\|`DESC` | Sort direction |
| `page` | int | Page number (default 1) |
| `limit` | int | Page size (default 10) |

Response:
```json
{
  "success": true,
  "data": [ { "id": 1, "first_name": "John", "...": "..." } ],
  "pagination": { "total": 42, "page": 1, "limit": 10, "totalPages": 5 }
}
```

### GET /employees/:id
Returns a single employee (with `department_name` joined).

### POST /employees  *(ADMIN)*
```json
{
  "first_name": "John", "last_name": "Smith", "email": "john@company.com",
  "phone": "9999999999", "designation": "SDE-1", "department_id": 1,
  "salary": 60000, "date_of_joining": "2026-01-15", "status": "ACTIVE",
  "gender": "MALE", "address": "..."
}
```

### PUT /employees/:id  *(ADMIN)*
Same body shape as POST.

### DELETE /employees/:id  *(ADMIN)*

---
## Departments

Protected; write ops require `ADMIN`.

### GET /departments
Returns all departments with `employee_count`.

### GET /departments/:id

### POST /departments  *(ADMIN)*
```json
{ "name": "Engineering", "description": "Product development" }
```

### PUT /departments/:id  *(ADMIN)*

### DELETE /departments/:id  *(ADMIN)*
Deleting a department sets `department_id = NULL` on its employees (ON DELETE SET NULL).

### POST /departments/:id/assign  *(ADMIN)*
Bulk-assign employees to a department.
```json
{ "employeeIds": [3, 7, 9] }
```

---
## Dashboard

### GET /dashboard/stats
Protected. Returns:
```json
{
  "success": true,
  "data": {
    "total": 42, "active": 38, "inactive": 4,
    "departmentWise": [ { "department": "Engineering", "count": 20 } ],
    "recent": [ { "id": 42, "first_name": "...", "created_at": "..." } ]
  }
}
```

---
## Profile

Protected.

### PUT /profile
```json
{ "name": "Jane D.", "avatar_url": "https://..." }
```

### PUT /profile/password
```json
{ "currentPassword": "old123", "newPassword": "newpass456" }
```

---
## Status Codes

| Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Resource created |
| 400 | Validation error |
| 401 | Not authenticated / invalid or expired token |
| 403 | Authenticated but forbidden (role check failed) |
| 404 | Resource not found |
| 409 | Conflict (duplicate email/name) |
| 500 | Server error |

## Postman
Import the routes above into a Postman collection, or hit `GET /api/health` first to confirm the server is up before testing auth flows.

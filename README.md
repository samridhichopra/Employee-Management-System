# Employee Management System (EMS)

A full-stack Employee Management System built with **React**, **Node.js/Express**, and **MySQL**. Designed as a resume-ready, production-style project demonstrating authentication, role-based access control, RESTful API design, and a normalized relational schema.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, React Router, Axios, React Toastify |
| Backend | Node.js, Express.js |
| Database | MySQL (mysql2) |
| Auth | JWT (access + refresh tokens) |
| Security | bcrypt password hashing, Helmet, input validation (express-validator) |
| Tooling | Postman (API testing), Git/GitHub |

---

## Features

**Authentication**
- Register / Login / Logout
- JWT access + refresh token flow with automatic silent refresh
- bcrypt password hashing
- Session-expiry handling (auto-redirect to login on token expiry)

**Employee Module**
- Add / Update / Delete / View employee
- Search (name, email, designation), filter (department, status), sort, and paginate

**Dashboard**
- Total / active / inactive employee counts
- Department-wise employee distribution
- Recently added employees

**Departments**
- Full CRUD
- Assign employees to a department

**Profile**
- Edit profile, change password

**Cross-cutting**
- Role-based access control (`ADMIN` / `USER`)
- Protected routes on the frontend, role/JWT middleware on the backend
- Confirmation dialog before delete
- Toast notifications, loading indicators, form validation
- 404 page
- MVC-style backend architecture with centralized error handling

---

## Project Architecture

```
ems/
├── backend/     Express REST API (MVC pattern)
├── frontend/    React SPA
└── docs/        SQL schema + API documentation
```

**Backend (MVC):**
- `models/` — raw SQL data-access layer (mysql2 connection pool, parameterized queries)
- `controllers/` — business logic, one file per resource
- `routes/` — Express routers wiring URLs → controllers, with validation chains
- `middleware/` — JWT auth (`protect`), role guard (`authorize`), centralized `errorHandler`, `express-validator` result handler
- `config/db.js` — MySQL connection pool
- `server.js` — app bootstrap (helmet, cors, morgan, route mounting, error handlers last)

**Frontend:**
- `context/AuthContext.js` — holds the logged-in user, exposes `login/register/logout`
- `services/api.js` — single Axios instance with request interceptor (attaches JWT) and response interceptor (silent refresh + forced logout on expiry)
- `routes/ProtectedRoute.js` — route guard checking auth state and role
- `components/` — reusable UI (Sidebar, Navbar, Layout, Loader, ConfirmDialog, Pagination)
- `pages/` — one component per route (Login, Register, Dashboard, EmployeeList, EmployeeForm, EmployeeDetails, Departments, Profile, NotFound)

**Database:** normalized 3-table schema (`users`, `employees`, `departments`) with foreign keys — see `docs/schema.sql`.

---

## Folder Structure

```
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── employeeController.js
│   ├── departmentController.js
│   ├── dashboardController.js
│   └── profileController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── errorHandler.js
│   └── validate.js
├── models/
│   ├── userModel.js
│   ├── employeeModel.js
│   └── departmentModel.js
├── routes/
│   ├── authRoutes.js
│   ├── employeeRoutes.js
│   ├── departmentRoutes.js
│   ├── dashboardRoutes.js
│   └── profileRoutes.js
├── utils/
│   ├── generateToken.js
│   └── seedAdmin.js
├── .env.example
├── package.json
└── server.js

frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout.js / Sidebar.js / Navbar.js
│   │   ├── Loader.js / ConfirmDialog.js / Pagination.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── pages/
│   │   ├── Login.js / Register.js / Dashboard.js
│   │   ├── EmployeeList.js / EmployeeForm.js / EmployeeDetails.js
│   │   ├── Departments.js / Profile.js / NotFound.js
│   ├── routes/
│   │   └── ProtectedRoute.js
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── global.css
│   ├── App.js
│   └── index.js
├── .env.example
└── package.json

docs/
├── schema.sql
└── API_DOCUMENTATION.md
```

---

## Installation & Setup

### Prerequisites
- Node.js ≥ 18
- MySQL ≥ 8
- npm

### 1. Clone and set up the database
```bash
git clone <your-repo-url>
cd ems
mysql -u root -p < docs/schema.sql
```
This creates the `ems_db` database with `users`, `employees`, `departments` tables and seed department data.

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# edit .env with your MySQL credentials and a strong JWT secret
npm run dev
```
Optionally seed a default admin account (`admin@ems.com` / `Admin@123`):
```bash
node utils/seedAdmin.js
```
API runs at `http://localhost:5000`. Confirm with `GET http://localhost:5000/api/health`.

### 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env
# ensure REACT_APP_API_URL points to your backend
npm start
```
App runs at `http://localhost:3000`.

### 4. Login
Register a new account via the UI, or log in with the seeded admin credentials above (change the password after first login).

---

## Environment Variables

**backend/.env**
| Variable | Description |
|---|---|
| `PORT` | API server port (default 5000) |
| `NODE_ENV` | `development` / `production` |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection |
| `JWT_SECRET` | Signing secret for access tokens |
| `JWT_EXPIRES_IN` | Access token lifetime (e.g. `1d`) |
| `JWT_REFRESH_SECRET` | Signing secret for refresh tokens |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token lifetime (e.g. `7d`) |
| `CLIENT_URL` | Allowed CORS origin (frontend URL) |

**frontend/.env**
| Variable | Description |
|---|---|
| `REACT_APP_API_URL` | Base URL of the backend API |

---

## API Testing (Postman)

Full endpoint reference is in [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md). Suggested flow:
1. `POST /api/auth/register` → create a user
2. `POST /api/auth/login` → copy `accessToken`
3. Add `Authorization: Bearer <token>` to subsequent requests
4. Exercise employee/department/dashboard/profile endpoints

---

## Resume Framing (suggested bullet points)

- Designed and built a full-stack Employee Management System (React, Node.js, Express, MySQL) with JWT-based authentication, bcrypt password hashing, and role-based access control (Admin/User).
- Implemented a normalized MySQL schema with foreign-key relationships across users, employees, and departments, and RESTful APIs following MVC architecture with centralized error handling and input validation.
- Built a responsive React frontend with protected routing, search/filter/sort/pagination, and silent JWT refresh with automatic session-expiry handling.

---

## License
This project is provided as a learning/portfolio reference. Free to use and adapt.

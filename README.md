# Production Order Dashboard

A web dashboard for manufacturing managers to view production orders, create new orders, and update their status.

## Features

- View production orders sorted by most recently created.
- Create orders with a product name, quantity, and due date.
- Update an order's status (`Pending`, `In Progress`, or `Completed`).

## Technology Stack
| Technology | Purpose | Technical Decision |
|---|---|---|
| **Vue 3** | Frontend framework | Selected for its component-based architecture and Composition API, which make the application easier to organize, reuse components, and maintain as features grow. |
| **TypeScript** | Programming language | Provides type checking to catch potential errors during development, improves code reliability, and makes the application easier to maintain and extend. |
| **Vuetify** | UI component library | Provides ready-to-use Material Design components, such as data tables, dialogs, forms, and date pickers. This speeds up development and helps maintain a consistent, responsive user interface. |
| **Pinia** | State management | Provides centralized state management for production order data, allowing multiple components to share and update data consistently while reducing unnecessary code duplication. |
| **Node.js + Express** | Backend framework | Express offers a lightweight and flexible framework for building RESTful APIs and organizing backend routes and middleware. |
| **Prisma ORM** | Database ORM | Provides type-safe database queries, simplifies database interactions, and offers schema management and migration support. This reduces the need to write repetitive SQL queries and improves maintainability. |
| **Vitest** | Testing framework | Provides a fast testing environment with native TypeScript and modern JavaScript support. Its compatibility with the Vite ecosystem makes it suitable for testing application logic and individual components. |

## Architecture

```text
Manufacturing manager
        |
        v
Vue 3 + Vuetify dashboard
        |  Pinia store / Axios
        v
Express REST API (/api/orders)
        |  Prisma ORM
        v
    PostgreSQL
```

The frontend handles presentation and form interactions. The backend exposes `GET /api/orders`, `POST /api/orders`, and `PATCH /api/orders/:id`, it validates requests and maintain orders data through the database layer.

## Getting Started

### Prerequisites

- Install Node.js version `^22.18.0 || >=24.12.0`. Run `node -v` to verify the Node.js version
- PostgreSQL database with version 15 or newer. Run `SELECT version()` to verify

### 1. Configure and initialize the backend

Create `backend/.env` with your local PostgreSQL connection and app settings:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/production_orders"
JWT_SECRET=your_jwt_secret
NODE_ENV=development
PORT=5000
FRONTEND_URL="http://localhost:5173"
```

Replace `USER`, `PASSWORD`, and the database name with values for your PostgreSQL instance. Create the database first if it does not already exist. Then run:

```sh
cd backend
npm install # install backend dependencies
npm run db:init # create database table and column
npm run db:seed # create default login account
npm run dev # run backend in development mode
```

The API listens on port `5000`, matching the frontend's Vite development proxy.

### 2. Run the frontend

In a second terminal:

```sh
cd frontend
npm install # install frontend dependencies
npm run dev # run frontend in development mode
```

Open the local URL printed by Vite (typically `http://localhost:5173`). Requests to `/api` are proxied to the backend.

### Login Account
| Email | Password |
|---|---|
| test@gmail.com | 123456 |

### Useful commands

Run these from the relevant `backend` or `frontend` directory:

| Directory | Command | Purpose |
|---|---|---|
| Backend | `npm run test:unit` | Run backend unit tests | 
| Backend | `npm run test:coverage` | Show test coverage report | 
| Frontend | `npm run test:unit` | Run frontend unit tests | 
| Frontend | `npm run build` | Frontend type-check and production build | 

## API Overview
Auth routes:
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

Order routes:
- `GET /api/orders` - Retrieve a list of production orders.
- `POST /api/orders` - Create a new production order.
- `PATCH /api/orders/:id` - Update the status of an existing order

## Testing strategy
Backend unit tests focus on input validation, business logic, API integration
| Testing Strategy | Description |
|---|---|
| Input Validation | Verify required fields, quantity positive value, valid due date, allowed status values | 
| Business Logic | Ensure order creation and status updates follow the expected business rules | 
| API Integration | Test HTTP response codes, response payloads and error handling |

## Test case and test coverage
![test-coverage](docs/backend-test-coverage.png)

## Scalability and future improvements

The current implementation is a straightforward single-API, single-database setup intended for a focused dashboard. As order volume and concurrent usage grow, useful next steps include:

- **Pagination**: Implement server-side pagination to handle large numbers of production orders efficiently.
- **Database Optimization**: Add indexes to frequently queried columns such as order status and due date.
- **Caching**: Introduce Redis to cache frequently accessed production order data and reduce database queries.
- **Load Balancing**: Deploy multiple backend instances behind a load balancer to distribute incoming requests.
- **Authentication & Authorization**: Implement role-based access control to restrict operations based on user permissions.
- **Background Processing**: Introduce a job queue for time-consuming tasks such as notifications and report generation.
- **Monitoring**: Introduce centralized logging and application monitoring to identify performance issues.

These are recommended improvements, not features currently implemented.

## Assumptions

- PostgreSQL is available locally and the supplied connection URL has permission to create or initialize the required schema.
- The Vite development server uses port `5173`, and the backend uses port `5000` unless its configuration is changed alongside the Vite proxy.
- The initial implementation supports three order statuses: Pending, In Progress, and Completed

## How this supports SuDu AI

The Production Order Dashboard supports SuDu AI's goal of automating 80% of routine operations by centralizing production order management and reducing the need for manual tracking and administrative work. Users can create orders, monitor production progress, update statuses, and track upcoming deadlines through a single interface. This improves operational visibility, reduces repetitive manual updates, and helps minimize human errors caused by scattered information or manual record-keeping. By making routine production management more organized and efficient, employees can spend less time on administrative tasks and focus more on decision-making and higher-value activities. The dashboard also provides a foundation for future automation, such as automatic status notifications, overdue order alerts, and AI-powered production planning.

## AI Usage Documentation
Github Copilot is using in this task to generate all the test code. 

Exact prompt provided to the AI: 
`Install and setup the unit test framework, then write at least two unit tests for the backend (e.g., testing order creation and validation) using a framework `

Output received from the AI:
- Installed Vitest in the backend
- Created vitest config file
- Created order.test.ts test code file

![ai-usage](docs/ai-prompt.png)

Modified the AI's output:
- order.test.ts file is create under services folder, I moved the file into tests folder, the tests folder can have all the test code include unit test and integration test.
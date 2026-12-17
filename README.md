# DevTrack — Developer Issue Tracker

DevTrack is a full-stack MERN application designed to help developers record, prioritize, track and resolve software issues through a centralized dashboard.

The application provides issue management, dashboard statistics, search, filtering, persistent database storage and input validation through a responsive user interface.

Developed as part of the Frigga Software Developer Internship Assessment.

## Features

- Create, view, edit and delete software issues.
- Assign priority levels: Low, Medium, High and Critical.
- Track issue status: Open, In Progress and Resolved.
- Dashboard displaying total, open, in-progress and resolved issues.
- Case-insensitive search across issue titles and descriptions.
- Combined priority and status filtering.
- Persistent data storage using MongoDB Atlas.
- Client-side and server-side input validation.
- Rejection of unexpected request fields.
- Centralized API error handling.
- Loading and empty states.
- Responsive user interface.
- Automated backend and frontend unit tests.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, JavaScript, CSS |
| UI Icons | Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| API | REST API, JSON, Fetch API |
| Testing | Node.js built-in test runner |
| Version Control | Git, GitHub |
| AI Development Tools | Code0, GitHub Copilot, ChatGPT |
| Development Environment | Visual Studio Code |

## Application Screenshots

### Dashboard

Displays issue statistics, priorities, statuses and available management actions.

![DevTrack Dashboard](screenshots/dashboard.png)

### Create Issue

Allows developers to report a new issue with a title, description, priority and status.

![Create Issue](screenshots/create-issue.png)

### Filtered Issues

Demonstrates the issue filtering functionality.

![Filtered Issues](screenshots/filtered-issues.png)

The screenshots contain illustrative sample issues created to demonstrate application functionality.

## Application Architecture

DevTrack follows a modular client-server architecture with separate frontend, backend and database layers.

```text
+--------------------------+
|      React Frontend      |
| Dashboard / Issue Form   |
| Search / Filters         |
+------------+-------------+
             |
        HTTP / JSON
             |
+------------v-------------+
|       Express API        |
| Routes and Middleware    |
+------------+-------------+
             |
+------------v-------------+
|       Controllers        |
| Validation / CRUD        |
+------------+-------------+
             |
+------------v-------------+
|      Mongoose Model      |
+------------+-------------+
             |
+------------v-------------+
|       MongoDB Atlas      |
|      Issue Collection    |
+--------------------------+
```

### Request Flow

1. The user performs an action through the React interface.
2. The frontend sends an HTTP request through the Fetch API.
3. Express receives and routes the request.
4. Request validation checks the supplied data where applicable.
5. The controller performs the required database operation.
6. Mongoose communicates with MongoDB.
7. The API returns the appropriate HTTP response.
8. React updates the interface and dashboard statistics.

## Project Structure

```text
DevTrack-ready/
|
|-- backend/
|   |-- controllers/
|   |   `-- issueController.js
|   |-- middleware/
|   |   `-- errorHandler.js
|   |-- models/
|   |   `-- Issue.js
|   |-- routes/
|   |   `-- issueRoutes.js
|   |-- tests/
|   |-- utils/
|   |   `-- validation.js
|   |-- app.js
|   |-- server.js
|   |-- package.json
|   |-- package-lock.json
|   `-- .env.example
|
|-- frontend/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- api.js
|   |   |-- issueUtils.js
|   |   |-- main.jsx
|   |   `-- styles.css
|   |-- tests/
|   |-- package.json
|   `-- package-lock.json
|
|-- docs/
|-- screenshots/
|-- .gitignore
`-- README.md
```

## Module Responsibilities

| File | Responsibility |
|---|---|
| backend/server.js | Database connection and server lifecycle |
| backend/app.js | Express application and middleware |
| backend/routes/issueRoutes.js | REST API route definitions |
| backend/controllers/issueController.js | Issue CRUD operations |
| backend/models/Issue.js | MongoDB schema and timestamps |
| backend/utils/validation.js | Request and ID validation |
| backend/middleware/errorHandler.js | Centralized error handling |
| frontend/src/App.jsx | Interface, forms, application state and CRUD actions |
| frontend/src/api.js | API communication and HTTP error handling |
| frontend/src/issueUtils.js | Search, filtering and dashboard statistics |
| frontend/src/styles.css | Responsive interface styling |

## Installation and Setup

### Prerequisites

- Node.js 22 or later (tested using Node.js 24)
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git
- Visual Studio Code (recommended)

On Windows PowerShell, use `npm.cmd` if the system execution policy blocks `npm`.

### Step 1: Obtain the Project

Clone this repository using the GitHub Code menu or download and extract the repository ZIP.

Open the project folder in Visual Studio Code.

### Step 2: Configure the Backend

Open a terminal in the project root.

```powershell
cd backend
npm.cmd ci
Copy-Item .env.example .env
```

Open the environment configuration file.

```powershell
code .env
```

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://127.0.0.1:5173
```

Replace the placeholder MongoDB connection string with a valid MongoDB Atlas or local MongoDB URI.

For MongoDB Atlas, configure a database user and allow the appropriate client IP address through Network Access.

Never commit the actual `.env` file or database credentials to GitHub.

### Step 3: Start the Backend

```powershell
npm.cmd start
```

The backend runs at:

http://127.0.0.1:5000

Health check endpoint:

http://127.0.0.1:5000/api/health

### Step 4: Start the Frontend

Open a second terminal from the project root.

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open the application in your browser:

http://127.0.0.1:5173

Keep both the backend and frontend terminals running.

For additional setup instructions, refer to [Windows Setup Guide](docs/WINDOWS_SETUP.md).

## REST API Documentation

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /api/health | Check API and database health | 200 |
| GET | /api/issues | Retrieve all issues | 200 |
| GET | /api/issues/:id | Retrieve a specific issue | 200 |
| POST | /api/issues | Create a new issue | 201 |
| PUT | /api/issues/:id | Update an existing issue | 200 |
| DELETE | /api/issues/:id | Delete an issue | 204 |

The health endpoint returns HTTP 503 when the database is unavailable.

The PUT endpoint replaces the editable fields of an existing issue.

### Example Request

POST `/api/issues`

```json
{
  "title": "Database connection timeout",
  "description": "Backend fails to reconnect after a temporary network interruption.",
  "priority": "High",
  "status": "Open"
}
```

### Database Schema

| Field | Type | Validation |
|---|---|---|
| _id | ObjectId | Automatically generated |
| title | String | Required, maximum 100 characters |
| description | String | Required, maximum 1000 characters |
| priority | String | Low, Medium, High, Critical |
| status | String | Open, In Progress, Resolved |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically updated |

Default priority: Medium.

Default status: Open.

## Input Validation and Error Handling

The application implements validation at the frontend, API and database levels.

- Required title and description fields.
- Whitespace trimming.
- Maximum input length validation.
- Priority and status enumeration validation.
- MongoDB ObjectId format validation.
- Rejection of unexpected request fields.
- Handling of malformed and oversized JSON requests.
- Centralized API error responses.
- Database availability checks.
- User-facing error messages.

### HTTP Error Responses

| Status Code | Meaning |
|---|---|
| 400 | Invalid request or input |
| 404 | Issue or endpoint not found |
| 413 | Request payload too large |
| 500 | Unexpected server error |
| 503 | Database unavailable |

## Testing and Verification

### Automated Testing Results

Automated tests were executed locally using the Node.js built-in test runner.

| Test Suite | Passed | Failed |
|---|---:|---:|
| Backend validation | 5 | 0 |
| Backend API workflow | 1 | 0 |
| Frontend utilities | 6 | 0 |
| Total | 12 | 0 |

The frontend production build was also completed successfully after the Code0-assisted changes.

### Backend Test Coverage

- Input trimming and default values.
- Rejection of unknown request fields.
- Missing, whitespace-only, oversized and non-string inputs.
- Valid and invalid priority/status values.
- MongoDB ID format validation.

### Frontend Test Coverage

- Dashboard status statistics.
- Combined search and filtering.
- Empty issue lists.
- Case-insensitive description search.
- Filters with no matching results.
- Statistics after changing an issue from Open to Resolved.

### Manual Functional Testing

The following workflows were verified locally using the running application connected to MongoDB Atlas before the final Code0-assisted validation changes.

| Test Case | Result |
|---|---|
| Data persistence after browser refresh | Passed |
| Search by issue title | Passed |
| Filter by priority | Passed |
| Filter by status | Passed |
| Edit issue and update dashboard statistics | Passed |
| Create and delete a temporary issue | Passed |
| Reject an empty issue title | Passed |

### Run Backend Tests

From the project root:

```powershell
cd backend
npm.cmd test
```

An additional API integration test is available:

```powershell
npm.cmd run test:api
```

A database integration test is also available:

```powershell
npm.cmd run test:db
```

The database test requires a valid MongoDB URI and permission to create and drop a temporary test database. It is designed to avoid using the normal application database.

### Run Frontend Tests

From the project root:

```powershell
cd frontend
npm.cmd test
```

### Production Build

From the frontend directory:

```powershell
npm.cmd run build
```

The production build is generated in the frontend `dist` directory.

## AI-Assisted Development Using Code0

Code0 v2.3.4, integrated with GitHub Copilot, was used to review the application, improve input validation and expand automated test coverage.

An initial HTTP 403 authorization issue prevented Code0 from responding. Access subsequently became functional, allowing three Code0-assisted development activities to be completed on the actual project.

### Activity 1: Architecture and Code Review

**Objective**

Understand the application architecture and identify potential improvements.

**Code0 Assistance**

Code0 inspected the frontend and backend source files and analyzed:

- MERN application architecture.
- Backend module responsibilities.
- REST API endpoints.
- MongoDB database flow.
- Frontend components and state management.

Code0 suggested three improvements:

1. Authentication and authorization.
2. Server-side searching, filtering and pagination.
3. Database indexes and additional integration testing.

**Evaluation and Decision**

The proposed improvements were evaluated against the scope of the assessment.

Authentication, pagination and database indexing were retained as future enhancements to avoid unnecessary complexity. Additional automated testing was selected as a practical improvement.

**Outcome**

The review provided a structured explanation of the application's architecture and identified areas for future improvement.

No source files were modified during this activity.

**Evidence**

![Code0 Architecture Review 1](screenshots/code0-architecture-1.png)

![Code0 Architecture Review 2](screenshots/code0-architecture-2.png)

![Code0 Architecture Review 3](screenshots/code0-architecture-3.png)

![Code0 Architecture Review 4](screenshots/code0-architecture-4.png)

### Activity 2: Input Validation Improvement

**Objective**

Improve API reliability by identifying missing validation cases.

**Code0 Assistance**

Code0 reviewed:

- backend/utils/validation.js
- backend/models/Issue.js
- backend/tests/validation.test.js

It identified that unexpected request fields were silently ignored and recommended rejecting them with an HTTP 400 response.

This improvement helps detect incorrect payload structures and misspelled field names instead of silently discarding unexpected data.

**Implementation**

After reviewing the proposal, the validation improvement was approved.

The validation logic and corresponding unit tests were updated to reject unexpected request fields while preserving the existing field defaults and validation rules.

Modified files:

- backend/utils/validation.js
- backend/tests/validation.test.js

**Independent Verification**

The backend unit tests were executed manually after the changes.

Results:

- 5 backend tests passed.
- 0 backend tests failed.
- The new unknown-field rejection test passed.
- Existing validation tests continued to pass.

**Evidence**

![Code0 Validation Review 1](screenshots/code0-validation-1.png)

![Code0 Validation Review 2](screenshots/code0-validation-2.png)

![Code0 Validation Review 3](screenshots/code0-validation-3.png)

![Code0 Validation Review 4](screenshots/code0-validation-4.png)

### Activity 3: Automated Test Generation

**Objective**

Improve frontend test coverage without changing application logic.

**Code0 Assistance**

Code0 reviewed the existing frontend utility functions and test file.

It added four unit tests covering:

1. Empty issue lists.
2. Case-insensitive description search.
3. Combined filters returning no matches.
4. Updated dashboard statistics after an issue changes from Open to Resolved.

Only `frontend/tests/issueUtils.test.js` was modified during this activity.

**Independent Verification**

The frontend tests and production build were executed manually after the changes.

Results:

- 6 frontend tests passed.
- 0 frontend tests failed.
- Production build completed successfully.
- No frontend application logic was modified.

**Evidence**

![Code0 Test Generation 1](screenshots/code0-testing-1.png)

![Code0 Test Generation 2](screenshots/code0-testing-2.png)

### Measurable Impact of Code0

| Metric | Before Code0 | After Code0 |
|---|---:|---:|
| Backend unit tests | 4 | 5 |
| Frontend unit tests | 2 | 6 |
| Total unit tests | 6 | 11 |
| Unknown request fields | Ignored | Rejected |
| Frontend production build | Successful | Successful |

Code0 helped identify improvement opportunities, implement stricter validation and expand automated test coverage.

### Responsible AI Usage

ChatGPT was used for the initial application implementation, project setup guidance and troubleshooting.

Code0 was subsequently used directly on the actual project for the three documented development activities.

AI-generated suggestions were evaluated before implementation. Backend and frontend unit tests were independently executed, and the frontend production build was verified.

The Code0 activities, decisions and verification results are documented above with supporting screenshots.

## Challenges and Solutions

### MongoDB Connectivity

An initial MongoDB connection string configuration issue prevented the backend from connecting.

The connection configuration was corrected and the application was successfully connected to MongoDB Atlas.

Data persistence was verified through browser refreshes.

### PowerShell Execution Policy

PowerShell blocked the standard npm script execution.

Using `npm.cmd` allowed dependency installation, application execution and automated testing without changing the system execution policy.

### Code0 Authorization

Code0 initially returned an HTTP 403 authorization error.

The extension and GitHub Copilot CLI configuration were investigated.

Code0 subsequently became functional, enabling architecture review, validation improvement and automated test generation.

### Input Validation

Unexpected request fields were previously ignored.

Code0 recommended stricter validation, which was implemented and verified through automated backend tests.

### Automated Test Coverage

The initial implementation contained six unit tests.

Code0-assisted improvements increased the total to eleven unit tests, including additional validation and frontend edge cases.

All eleven unit tests passed during local verification.

## Security Considerations

- Database credentials are stored in environment variables.
- Actual environment configuration must not be committed.
- CORS is configured for the intended frontend origin.
- Request inputs are validated before database operations.
- Unexpected request fields are rejected.
- Centralized error handling is implemented.
- npm dependency audits are used to identify known vulnerabilities.

The initial backend dependency audit identified two critical vulnerabilities associated with the MongoDB driver dependency. Following dependency remediation, the backend audit reported zero vulnerabilities.

The frontend dependency audit also reported zero vulnerabilities.

This application is a demonstration project and is not intended to be exposed publicly as a production service without additional security controls.

## Known Limitations

- Authentication and authorization are not implemented.
- Designed as a single-user demonstration application.
- No multi-user collaboration.
- Search, filtering and statistics are calculated on the frontend.
- Server-side pagination is not implemented.
- Intended for modest issue volumes.
- The application runs locally and is not publicly deployed.
- Full manual regression testing after the final validation changes remains to be verified.
- Backend validation and API workflow tests passed following the dependency changes.

## Future Enhancements

- User authentication and role-based access control.
- Server-side search, filtering and pagination.
- Database indexing for improved query performance.
- Issue assignment and collaboration.
- Activity history and audit logs.
- Additional integration and end-to-end tests.
- Cloud deployment with appropriate security controls.

## Author

**Rohit**

B.E. Electronics and Communication Engineering

Dayananda Sagar College of Engineering, Bengaluru

Graduating in 2027.

Developed for the Frigga Software Developer Internship Assessment.

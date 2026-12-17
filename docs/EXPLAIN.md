# Five-minute implementation walkthrough

1. React holds the issue list in state. useEffect calls api.list when the app mounts. When state changes, React rerenders the dashboard.
2. api.js wraps fetch and checks response status, including DELETE's empty 204 response. JSON is used for API requests and responses.
3. Express matches the HTTP method and route. The controller uses validateIssue/validateId before calling the Mongoose model.
4. Mongoose defines required fields, enums and timestamps. MongoDB stores the documents persistently. The backend waits for a successful MongoDB connection before accepting requests.
5. After successful create/update/delete, React changes its list state; statistics and filters are derived from that list. Reloading fetches persisted data again.
6. Server-side error handling returns safe JSON errors; frontend shows error messages and retry controls.

## Common interview questions
- Why split routes/controllers/models? Each has one responsibility; changing validation or database behavior need not change the route definitions.
- What is CRUD? Create, read, update and delete. POST, GET, PUT and DELETE implement them.
- Why validate on backend as well as frontend? A client can bypass HTML controls and call APIs directly.
- Why Mongoose? It models documents with schemas and provides database query methods and validation.
- Why are secrets in .env? To separate deployment-specific settings from public source code. .gitignore helps keep credentials out of Git.
- Why use CORS? The frontend and API use different ports, hence different browser origins.
- What does the API test prove? HTTP routes and responses using a fake model. The real DB test separately verifies persistence.
- What would improve production readiness? Authentication/authorization, pagination, server-side filters, rate limiting, deployment and broader tests.

Review each source file yourself and explain the data flow in your own words. Do not claim Code0 usage or tests you did not perform.

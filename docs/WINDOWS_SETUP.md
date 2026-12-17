# Windows quick start (PowerShell)

## 1. Extract the ZIP without overwriting your original project

Download the ZIP to Downloads. Open PowerShell and run:

```powershell
$zip = "$HOME\Downloads\DevTrack_MERN.zip"
$target = "$HOME\DevTrack-ready"
Expand-Archive -LiteralPath $zip -DestinationPath $target
cd $target
code .
```

If your ZIP was saved elsewhere, adjust the first line. If DevTrack-ready already exists, choose a new unused folder instead. This leaves C:\Users\tanji\DevTrack untouched. The new folder contains backend, frontend, docs, README.md and .gitignore directly. You do not need to scaffold Vite again.

If Git is not recognized in a fresh PowerShell:
```powershell
$env:Path += ";C:\Program Files\Git\cmd"
git --version
```

## 2. MongoDB setup

Use your existing MongoDB Atlas account or create one at https://www.mongodb.com/atlas. Choose a free option if available; do not buy a plan for the assessment.

- Create a cluster and a database user (not your Atlas account password).
- Under network access, allow your current IP address only.
- In the cluster's Connect / Drivers screen, copy the MongoDB URI.
- Replace the password placeholder locally (URL-encode special characters if applicable). Include the database name devtrack before the query string, for example:
  `mongodb+srv://USERNAME:PASSWORD@CLUSTER/devtrack?retryWrites=true&w=majority`
- Keep the real connection string private. Never paste it into chat or GitHub.

## 3. Start backend

From the DevTrack-ready folder in VS Code terminal:

```powershell
cd backend
npm.cmd ci
Copy-Item .env.example .env
code .env
```

Replace only MONGODB_URI with your actual URI; use the other values from .env.example. Save the file and run:
```powershell
npm.cmd start
```

Wait for DevTrack API: http://localhost:5000. In a browser, check http://127.0.0.1:5000/api/health. Expected: status ok, database connected.

## 4. Start frontend

Open a NEW PowerShell terminal, leaving backend running:
```powershell
cd "$HOME\DevTrack-ready\frontend"
npm.cmd ci
npm.cmd run dev
```
Open http://127.0.0.1:5173. Create issues using the New issue button. Refresh to verify persistence, then edit, filter and delete. Use docs/TESTING.md to record results. Take a screenshot of your working dashboard for the README.

If an install fails, check the error before changing package versions. If port 5000/5173 is in use, stop the old project server with Ctrl+C in its terminal. If MongoDB startup fails, check URI, password escaping, cluster state and Atlas IP allowlist. If the browser reports an API connection error, check that the backend is running and the exact frontend origin matches CLIENT_ORIGIN. Use the 127.0.0.1 addresses above.

## 5. Run tests

Open another terminal:
```powershell
cd "$HOME\DevTrack-ready\backend"
npm.cmd test
npm.cmd run test:api
npm.cmd run test:db
cd ../frontend
npm.cmd test
npm.cmd run build
```

The real DB test may skip if .env is missing, or fail if the database user lacks permission to create/drop an isolated test database. Do not mark skipped tests as pass.

## 6. Prepare GitHub submission

Complete the test checklist and README screenshot section. Review all code and record only genuine AI activities. The Code0 blocker remains a mandatory requirement issue; inform Frigga and ask what they permit.

Create a new public GitHub repository named devtrack (empty; do not initialize a README). Then, from the project root:

```powershell
cd "$HOME\DevTrack-ready"
git init
git add .
git status
git diff --cached --name-only
```
Check the listed files: .env, node_modules and dist must NOT be staged. .env.example is safe because it contains placeholders. If a real .env is staged, remove it from the index before committing. Configure git user.name and user.email if Git asks.

```powershell
git commit -m "Build MERN issue tracking application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/devtrack.git
git push -u origin main
```

Replace YOUR_USERNAME. Sign in to GitHub if prompted. Open the public repo link and verify the README, screenshot and source files. Share the actual repo link with Frigga using their requested submission channel.

# ProTech — Student Marksheet Management System

A MERN-stack academic marksheet application based on the supplied major-project report. It includes a React student portal, teacher portal, Express REST API, MongoDB persistence, JWT authentication, role-based authorization, automatic grade calculations, SGPA/CGPA summaries and PDF marksheet export.

## Technology
- Frontend: React 18, Vite, React Router, Axios, jsPDF, jspdf-autotable
- Backend: Node.js 20+, Express 4, Mongoose 8, JWT, bcryptjs
- Database: MongoDB local or MongoDB Atlas

## Requirements
Install Node.js 20 LTS or newer, Git, and MongoDB Community Server (or create a MongoDB Atlas cluster).

## Run locally

### 1. Configure MongoDB
Start MongoDB locally, or create an Atlas database user and copy the connection string.

### 2. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

Seed demo records (this command CLEARS existing users, subjects, exams and marks in the selected database before inserting demo data; use only on a fresh development database):
```bash
npm run seed
```
Start the API:
```bash
npm run dev
```
API health check: http://localhost:5000/api/health

### 3. Frontend (open a second terminal)
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` if the API is not running at the default URL. Start:
```bash
npm run dev
```
Open http://localhost:5173

## Demo login
- Teacher: `teacher@protech.demo` / `Teacher@123`
- Student: `student@protech.demo` / `Student@123`

Change demo passwords and use your own secret before any public deployment. Do not use real student data in a public demo database.

## REST API
All protected endpoints require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Signed-in | Current user |
| GET | `/api/students` | Teacher | List students |
| POST | `/api/students` | Teacher | Create student |
| DELETE | `/api/students/:id` | Teacher | Delete student |
| GET | `/api/subjects` | Signed-in | List subjects; optional `?semester=3` |
| POST | `/api/subjects` | Teacher | Create subject |
| PUT | `/api/subjects/:id` | Teacher | Update subject |
| DELETE | `/api/subjects/:id` | Teacher | Delete subject |
| GET | `/api/exams` | Signed-in | List examinations |
| POST | `/api/exams` | Teacher | Create examination |
| DELETE | `/api/exams/:id` | Teacher | Delete examination |
| POST | `/api/marks` | Teacher | Create/update a student's subject mark |
| GET | `/api/marks/student/:studentId` | Signed-in (own student ID for students) | Read marks |
| GET | `/api/marks/my-results` | Student | Semester marks, SGPA and CGPA |
| DELETE | `/api/marks/:id` | Teacher | Delete mark |

## Grade calculation
The supplied report lists grade labels and grade points (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0) but does not clearly specify percentage boundaries. This implementation uses editable default bands in `backend/utils/grades.js` (90/80/70/60/50/45/40). Confirm the official grade thresholds and CGPA policy with your university before using this for official results.

SGPA = Σ(credit × grade point) / Σ(credits). CGPA is calculated as a credit-weighted average of semester SGPAs. The student view currently uses the most recently created exam for each semester in the cumulative summary.

## Database collections
- `users`: name, unique email, bcrypt password hash, role, roll number
- `subjects`: name, unique code, credits, semester
- `exams`: name, semester, academic year, maximum marks
- `marks`: student, exam and subject references; marks, percentage, grade and grade point

## GitHub upload
1. Create a new empty repository on GitHub, for example `protech-student-marksheet-management`.
2. Extract/open this project folder in VS Code.
3. Ensure `.env` files are not committed (they are ignored by `.gitignore`).
4. Open terminal in the project root and run:
```bash
git init
git add .
git commit -m "Initial ProTech marksheet management system"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/protech-student-marksheet-management.git
git push -u origin main
```
5. Replace `YOUR-USERNAME` with your GitHub username.

## Deploy (optional)
- Create a MongoDB Atlas database and allow the backend host to connect.
- Deploy `backend` to Render/Railway. Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL` and `PORT` as environment variables. Build/install command: `npm install`; start command: `npm start`.
- Deploy `frontend` to Vercel. Set `VITE_API_URL` to the deployed backend URL plus `/api`. Build command: `npm run build`; output directory: `dist`.
- Update backend `CLIENT_URL` to the deployed frontend origin.

## Notes
This is a starter implementation intended for learning, demonstration and further testing. Review security, data retention, grade rules, audit logging and deployment settings before production use. The seed script is destructive for the configured database.

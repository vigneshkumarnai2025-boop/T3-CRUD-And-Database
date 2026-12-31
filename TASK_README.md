# T3: CRUD Modules for Applications, Mentors, Tasks & Submissions (MongoDB)

**Project:** Megthiran Internship Management Portal (`26T-M2-FSWD-P01`)  
**Snapshot:** Complete cumulative codebase as of Phase **T3**

## What This Task Delivers
- Adds Mongoose models: `Application`, `Mentor`, `Task`, `Submission`, and `ActivityLog`.
- Adds shared domain/status constants, Zod validators, pagination & safe regex search helpers.
- Adds protected REST APIs for `/applications`, `/mentors`, `/tasks`, and `/submissions` with server-side RBAC and ownership checks.
- Enforces business rules: pending-only edits, domain/capacity checks on mentor allocation, approved-intern-only tasks, automatic status sync on submissions/reviews.
- Adds `seedMentors.js` (`npm run seed:mentors`) and audit log recording via `logActivity`.

## How to Run
```powershell
# Terminal 1 (Backend)
cd server
Copy-Item .env.example .env   # set MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run seed:admin
npm run seed:mentors
npm run dev

# Terminal 2 (Frontend)
cd client
npm install
npm run dev
```

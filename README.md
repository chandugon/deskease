<img width="1532" height="714" alt="image" src="https://github.com/user-attachments/assets/b52d2f1a-8a40-424d-a345-63e0525aa0f7" /># DeskEase – Smart IT Helpdesk Management System

A small, responsive MERN-stack application for recording and managing internal IT support requests. Employees can submit issues; a support team can search, filter, prioritize, update and resolve them.

## Live Demo

- **Frontend Application:** https://deskease-1.onrender.com
- **Backend API:** https://deskease-g4nn.onrender.com
- **Backend Health Check:** https://deskease-g4nn.onrender.com/api/health
- **GitHub Repository:** https://github.com/chandugon/deskease

The application is deployed using Render, with MongoDB Atlas
used for persistent database storage.

## Features
- Create, read, update and delete support tickets.
- Track Open, In Progress and Resolved statuses.
- Categorize Hardware, Software, Network, Account Access and Other issues.
- Set Low, Medium or High priority.
- Search by ticket title or description and filter by status, priority and category.
- Dashboard counts for total, open, in-progress, resolved and unresolved high-priority tickets.
- Frontend and backend validation, consistent JSON errors and responsive layout.

## Technology
- MongoDB + Mongoose – document database and data modelling
- Express.js + Node.js – REST API
- React 18 + Vite – frontend
- express-validator – request validation
- Node.js built-in test runner + Supertest – basic API tests

## Project structure
```text
deskease-project/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/ticketController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Ticket.js
│   │   ├── routes/ticketRoutes.js
│   │   ├── utils/asyncHandler.js
│   │   ├── app.js
│   │   ├── server.js
│   │   └── seed.js
│   └── tests/
└── frontend/
    └── src/
        ├── components/
        ├── services/api.js
        ├── App.jsx
        └── styles.css
```

## Requirements before you start
1. Install Node.js LTS (which includes npm).
2. Install Visual Studio Code.
3. Create a free MongoDB Atlas cluster at https://www.mongodb.com/atlas or install MongoDB Community Server locally.
4. In Atlas, create a database user, allow your current IP address in Network Access, and copy the Node.js connection string. Replace `<password>` with the database user's password. Do not share or commit this connection string.

## Run the application (Windows / VS Code)
Open the extracted `deskease-project` folder in VS Code.

### Step 1 – Configure the backend database
Open a terminal in VS Code and run:
```bash
cd backend
npm install
```
Copy `.env.example` to a new file named `.env`. Open `backend/.env` and set `MONGODB_URI`:

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://YOUR_DB_USER:YOUR_DB_PASSWORD@YOUR_CLUSTER.mongodb.net/deskease?retryWrites=true&w=majority
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```
For local MongoDB, use:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/deskease
```
Keep `.env` private. Never upload it to GitHub. `.gitignore` excludes it.

### Step 2 – Start the backend
In the `backend` terminal:
```bash
npm run dev
```
Expected messages include `MongoDB connected` and `DeskEase API running at http://localhost:5000`.
Test the backend by opening http://localhost:5000/api/health. You should see a JSON success response.

### Step 3 – Start the React frontend
Open a **second** VS Code terminal (leave the backend running):
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite, normally http://localhost:5173.

### Step 4 – Add sample tickets (optional)
Stop neither server; open a third terminal:
```bash
cd backend
npm run seed
```
Refresh the browser. The seed script clears existing tickets and inserts three demo tickets. Do not run it if you want to preserve your own data.

## How MongoDB connection works – simple explanation
1. The backend reads `MONGODB_URI` from `backend/.env` using `dotenv`.
2. `server.js` calls `connectDB()` before starting Express. This prevents the API from starting before the database connection is ready.
3. `db.js` uses `mongoose.connect(uri)` to connect to the database named `deskease`.
4. `Ticket.js` defines the ticket structure (title, description, category, priority, status and requester). Mongoose turns this schema into the `tickets` collection.
5. When the React app submits a ticket, `frontend/src/services/api.js` sends JSON to `POST /api/tickets`.
6. Express validates the request, the controller calls `Ticket.create()`, and Mongoose saves the document in MongoDB.
7. The API returns JSON; React refreshes the list and dashboard counts.

**Important:** MongoDB Atlas connection strings contain credentials. Do not paste them into source code, screenshots, public chat, or Git commits. If a password contains special characters, URL-encode it.

## API reference
Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/tickets` | List tickets; optional `search`, `status`, `priority`, `category` query parameters |
| GET | `/tickets/stats` | Dashboard counts |
| GET | `/tickets/:id` | Get one ticket |
| POST | `/tickets` | Create a ticket |
| PUT | `/tickets/:id` | Update ticket fields |
| DELETE | `/tickets/:id` | Delete a ticket |

Example POST body:
```json
{
  "title": "Wi-Fi disconnects frequently",
  "description": "My laptop disconnects from the office Wi-Fi several times each hour.",
  "category": "Network",
  "priority": "High",
  "requester": "Alex"
}
```

Valid categories: `Hardware`, `Software`, `Network`, `Account Access`, `Other`.
Valid priorities: `Low`, `Medium`, `High`.
Valid statuses: `Open`, `In Progress`, `Resolved`.

## Test and verify
From `backend/`:
```bash
npm test
```
The included automated tests check the health endpoint and consistent 404 handling. Also manually verify these key workflows in the browser:
1. Create a valid ticket and confirm it appears in the table and MongoDB Atlas `deskease` → `tickets` collection.
2. Try a title shorter than 3 characters and a description shorter than 10 characters; confirm validation prevents submission.
3. Change a ticket status and verify the dashboard count changes.
4. Search for a word in a ticket title/description.
5. Apply each filter and combine filters.
6. Edit a ticket, refresh the page, and confirm the change remains.
7. Delete a ticket and confirm it disappears.
8. Stop the backend and confirm the frontend displays a helpful connection error.

Known scope/limitations: This assessment-sized version does not include user login/roles, file attachments, email notifications, pagination or deployment. Add these only if you have time and can explain and test them.

## Required Code0 development activity log
The assessment explicitly requires Code0 VS Code Extension use and 3–5 examples. Install it from https://marketplace.visualstudio.com/items?itemName=frigga.code0. Use it during your own development, verify its suggestions, and complete `docs/CODE0-ACTIVITY-LOG.md` with truthful details. Do not claim activities you did not perform.

## GitHub submission checklist
- [ ] Run backend and frontend locally.
- [ ] Configure MongoDB without committing `.env`.
- [ ] Run automated tests and the manual workflow checklist.
- [ ] Use Code0 and complete the activity log with 3–5 real examples.
- [ ] Add genuine screenshots to `docs/screenshots/` (create this folder if needed).
- [ ] Create a **public** GitHub repository named `deskease-helpdesk`.
- [ ] Push the project source and README; check that no `.env` or database password was committed.
- [ ] Put the repository URL and any demo URL in your submission email.

## Architecture overview
```text
React UI (localhost:5173)
   | fetch JSON over HTTP
   v
Express routes (/api/tickets)
   | validate request
   v
Ticket controller
   | Mongoose model
   v
MongoDB database (deskease / tickets collection)
```


<img width="1535" height="822" alt="image" src="https://github.com/user-attachments/assets/9d852127-e1b2-4e0d-95a3-02b7698e62a4" />
<img width="1516" height="758" alt="image" src="https://github.com/user-attachments/assets/b13fedd9-bfd6-4c06-80ce-d1dd83a51516" />
<img width="1535" height="766" alt="image" src="https://github.com/user-attachments/assets/ac7d44ae-9958-469b-b78a-4cc1f70623c9" />
<img width="1532" height="774" alt="image" src="https://github.com/user-attachments/assets/3d5e4c21-94e1-458a-ae86-34a938ce355d" />
<img width="1532" height="714" alt="image" src="https://github.com/user-attachments/assets/4c488843-3951-4973-89dd-94fcfe9425f6" />





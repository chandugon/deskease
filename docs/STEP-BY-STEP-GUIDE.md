# DeskEase – beginner-friendly setup guide

## What you are running
There are two programs:
- **Backend**: Node + Express, port 5000. It receives requests and talks to MongoDB.
- **Frontend**: React + Vite, port 5173. It is the screen you use in your browser.
- **MongoDB**: saves tickets so they remain after you close or refresh the browser.

## First-time setup
1. Install Node.js LTS from https://nodejs.org/ and restart VS Code after installation.
2. Create a MongoDB Atlas account at https://www.mongodb.com/atlas.
3. Create a free cluster, create a database user (username/password), and add your current IP in Network Access.
4. Select Connect → Drivers → Node.js and copy the connection string.
5. Extract the ZIP and open the `deskease-project` folder in VS Code.

## Connect MongoDB (the important part)
1. Open VS Code terminal: Terminal → New Terminal.
2. Run `cd backend` and then `npm install`.
3. In VS Code Explorer, copy `backend/.env.example` and name the copy `.env`.
4. Open `.env`. Replace the sample `MONGODB_URI` with your Atlas connection string. Replace `<password>` with your database user's password and add `/deskease` before the query string if the database name is not already present.
5. Save the file. Do not put quotation marks around the URI unless required, and do not add spaces around `=`.

Example format (not a real credential):
`MONGODB_URI=mongodb+srv://dbUser:dbPassword@cluster-name.xxxxx.mongodb.net/deskease?retryWrites=true&w=majority`

If connection fails:
- `bad auth`: check the database username/password (not your Atlas website login).
- `IP not allowlisted`: add your current IP under Atlas Network Access.
- `ENOTFOUND`: check the cluster hostname and internet connection.
- `MONGODB_URI is missing`: make sure the file is named exactly `.env` and is inside `backend`.
- Password contains `@`, `#`, `/`, `:` or other reserved symbols: URL-encode the password.

## Start both parts
**Terminal 1 – backend** (inside `backend`): `npm run dev`

Wait until it says MongoDB connected and API running. Open `http://localhost:5000/api/health` to check.

**Terminal 2 – frontend** (open a new terminal, then `cd frontend`):
`npm install`
`npm run dev`

Open `http://localhost:5173` in Chrome.

## Understand one ticket from screen to database
1. You click Create ticket and fill in the React form.
2. React calls `ticketApi.create()` in `frontend/src/services/api.js`.
3. The browser sends a POST request to `/api/tickets`.
4. Express matches the route in `backend/src/routes/ticketRoutes.js`.
5. express-validator checks the values.
6. `ticketController.js` calls `Ticket.create()`.
7. Mongoose uses `Ticket.js` schema and saves a document to MongoDB.
8. Express sends a success response; React reloads the tickets and summary.

## Suggested learning order
1. Run the app before changing code.
2. Create one ticket and inspect it in Atlas → Browse Collections.
3. Read `Ticket.js` to understand the fields.
4. Read `ticketRoutes.js` to understand the URLs and validation.
5. Read `ticketController.js` to understand database operations.
6. Read `api.js` and `TicketModal.jsx` to understand frontend-to-backend communication.
7. Change one small feature, test it, and explain it in your own words.

## Before submission
Run `npm test` in backend, complete the manual test list in README, install and genuinely use Code0, complete the activity log, add your own screenshots, and publish the repository.

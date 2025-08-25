# Electronic Attendance App

This project is a simple electronic attendance application for the Staff of Lafia Local Government Education Authority. It features a Node.js backend, a React frontend for administration, and an Electron client for interacting with a biometric scanner.

## Project Structure

- `/backend`: The Node.js, Express, and SQLite backend server.
- `/frontend`: The React-based admin web application.
- `/scanner-client`: The Electron-based desktop application for the scanner.

## How to Run

### Backend
1.  Navigate to the `backend` directory: `cd backend`
2.  Install dependencies: `npm install`
3.  Start the server: `npm start`
    - The server will run on `http://localhost:3000`.

### Frontend (Admin App)
1.  Navigate to the `frontend` directory: `cd frontend`
2.  Install dependencies: `npm install`
3.  Start the development server: `npm start`
    - The app will be available at `http://localhost:1234`.

### Scanner Client
1.  Navigate to the `scanner-client` directory: `cd scanner-client`
2.  Install dependencies: `npm install`
3.  Start the Electron app: `npm start`

## API Documentation

### Staff API
- `GET /api/staff`: Get all staff members.
- `POST /api/staff`: Create a new staff member.
- `GET /api/staff/:id`: Get a staff member by ID.
- `PUT /api/staff/:id`: Update a staff member.
- `DELETE /api/staff/:id`: Delete a staff member.

### Attendance API
- `POST /api/attendance`: Record an attendance. Expects `{ "staff_psn_number": "..." }`.

### AI Webhook API
- `POST /api/webhook/ai`: An endpoint to receive data from a future AI service.
- **Security:** The endpoint requires a secret token to be passed in the `x-secret-token` header. The default token is `your-super-secret-token`.
- **Payload:** The endpoint will accept any JSON body and log it to the console.

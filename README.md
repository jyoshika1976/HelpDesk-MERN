# HelpDesk – Customer Support Ticket Management System

A MERN stack web application designed to help users create, manage, track, and resolve customer support tickets.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Create, view, update, and delete support tickets
- Ticket status management
- Priority management
- Search and filter tickets
- Dashboard for ticket tracking
- MongoDB database integration

## Technologies Used

**Frontend**
- React.js
- Vite
- Axios
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
HelpDesk-MERN/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   └── middleware/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jyoshika1976/HelpDesk-MERN.git
cd HelpDesk-MERN
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/helpdesk
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## Database

MongoDB is used to store user accounts and support tickets.

Collections:
- users
- tickets

## Testing

The application was manually tested for:

- User registration and login
- Ticket creation
- Ticket editing
- Ticket status updates
- Ticket search and filtering
- Ticket deletion
- MongoDB data persistence

## Code0 Usage Documentation

Code0 was used as an AI-assisted code review tool during the development and review of the HelpDesk MERN application. It helped examine the backend authentication, frontend integration, and ticket management functionality. The suggestions were reviewed against the existing source code. Code0 did not automatically modify any project files.

### Activity 1: Backend Authentication and Security Review

**Prompt given to Code0:**

"Review my Express.js authentication routes. Check user registration, login functionality, bcrypt password hashing, JWT token generation, and authentication middleware. Identify errors and suggest improvements."

**How Code0 helped:**

Code0 reviewed the authentication implementation and identified possible improvements related to JWT secret handling, token expiry, password validation, login rate limiting, CORS configuration, and server error handling.

**Independent verification:**

Reviewed the authentication routes, middleware, User model, environment configuration, and Git ignore rules. Checked the password hashing and authentication implementation.

**Outcome:**

Identified security improvements and confirmed the existing password hashing, JWT verification, and protected ticket access implementation.

### Activity 2: React Frontend and API Integration Review

**Prompt given to Code0:**

"Review my HelpDesk MERN frontend. Examine the React login page, registration page, dashboard, Axios API integration, token handling, form validation, error handling, and React Router navigation. Identify bugs, security concerns, and missing functionality. Do not modify any files."

**How Code0 helped:**

Code0 identified missing React Router navigation, hardcoded API URLs, token storage risks, missing loading states, and possible improvements in frontend validation and error handling.

**Independent verification:**

Reviewed the React components, API configuration, authentication flow, and dashboard implementation against the findings.

**Outcome:**

Identified improvements for frontend navigation, API integration, form validation, and user experience.

### Activity 3: Ticket Management Functionality Review

**Prompt given to Code0:**

"Review my HelpDesk MERN ticket management functionality. Examine ticket creation, viewing, editing, deletion, status updates, priority management, search, filtering, backend ticket routes, MongoDB models, and ticket ownership validation. Identify bugs, security issues, and missing functionality. Explain your findings in simple language. Do not modify any files."

**How Code0 helped:**

Code0 reviewed the ticket management implementation and identified improvements related to backend validation, MongoDB queries, pagination, search and filtering, loading states, and error handling.

**Independent verification:**

Reviewed the ticket routes, MongoDB ticket model, and frontend dashboard. Compared the findings with the existing CRUD operations and ticket ownership checks.

**Outcome:**

Confirmed the implementation of ticket CRUD operations and ownership checks, and identified improvements for validation, reliability, and scalability.

### Summary of Code0 Usage

Code0 helped review three major areas of the HelpDesk application: backend authentication, frontend integration, and ticket management. Its suggestions helped identify potential issues and areas for improvement.

All three reviews were performed without automatically modifying project files. The findings were examined against the existing source code before deciding on further improvements.

## Limitations and Future Improvements

- Add email notifications for ticket updates.
- Add role-based access for administrators and support agents.
- Add automated frontend and backend tests.
- Deploy the application for public access.

## Author

Jyoshika Kunkalagunta

GitHub: https://github.com/jyoshika1976
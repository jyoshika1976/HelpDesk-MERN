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

Code0 was used as an AI-assisted development tool during the development and review of the HelpDesk MERN application. It helped with code review, debugging suggestions, and improving application functionality. All suggested changes were independently reviewed and tested.

### Activity 1: Backend Authentication and Security

- **Prompt given to Code0:**

  "Review my Express.js authentication routes. Check user registration, login functionality, bcrypt password hashing, JWT token generation, and authentication middleware. Identify errors and suggest improvements."

- **How Code0 helped:**

  Code0 helped review the authentication logic, identify potential issues in registration and login, and suggest improvements to password verification and JWT authentication.

- **Independent verification:**

  Tested user registration and login using the application. Checked the registered user record in MongoDB Compass and verified that passwords were stored as hashed values.

- **Outcome:**

  Improved understanding of backend authentication, password security, and user login validation.

### Activity 2: React Frontend and API Integration

- **Prompt given to Code0:**

  "Review my React HelpDesk frontend. Check the login form, registration form, Axios API integration, form validation, and error handling. Suggest improvements while maintaining the existing UI design."

- **How Code0 helped:**

  Code0 suggested improvements to frontend API communication, form validation, and error handling between the React frontend and Express backend.

- **Independent verification:**

  Tested the registration and login forms in the browser and checked whether the frontend communicated correctly with the backend.

- **Outcome:**

  Improved understanding of React components, API integration, and frontend-backend communication.

### Activity 3: Ticket Management Functionality

- **Prompt given to Code0:**

  "Review my HelpDesk ticket management system. Check ticket creation, editing, deletion, status updates, search, and filtering. Identify possible bugs and recommend improvements."

- **How Code0 helped:**

  Code0 helped review ticket management logic and suggested improvements for handling ticket operations and maintaining data consistency.

- **Independent verification:**

  Created, edited, updated, searched, and deleted support tickets. Checked the stored ticket records in MongoDB Compass.

- **Outcome:**

  Verified the main ticket management workflow and improved understanding of CRUD operations and MongoDB integration.

### Summary of Code0 Usage

Code0 was used as a development assistant for reviewing code, identifying potential issues, and suggesting improvements. The suggested changes were reviewed, and the application's functionality was independently tested before accepting them.

## Limitations and Future Improvements

- Add email notifications for ticket updates.
- Add role-based access for administrators and support agents.
- Add automated frontend and backend tests.
- Deploy the application for public access.

## Author

Jyoshika Kunkalagunta

GitHub: https://github.com/jyoshika1976
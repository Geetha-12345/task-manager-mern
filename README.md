# MERN Stack Task Manager Application

A full-stack Task Manager application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). This application allows users to manage their daily tasks efficiently with complete CRUD (Create, Read, Update, Delete) operations.

## Project Overview

The MERN Stack Task Manager is designed to provide a simple and user-friendly interface for managing tasks. Users can add new tasks, view existing tasks, update task details, and delete tasks.

The application integrates a React frontend with a Node.js and Express.js backend, using MongoDB to store task information.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

### Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## Features

- Create new tasks.
- Display all available tasks.
- Update existing tasks.
- Delete tasks.
- REST API integration.
- Input validation.
- Error handling.
- MongoDB database integration.
- Responsive and user-friendly interface.

## CRUD Operations

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Add a new task |
| Read | GET | Retrieve all tasks |
| Update | PUT | Update an existing task |
| Delete | DELETE | Remove a task |

## Project Structure

```text
task-manager-mern/
│
├── backend/
│   ├── models/
│   │   └── Task.js
│   ├── index.js
│   ├── package.json
│   └── .env.example
│
├── fronted/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── screenshots/
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Geetha-12345/task-manager-mern.git
```

### 2. Navigate to the Project

```bash
cd task-manager-mern
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Configure your MongoDB connection string in the `.env` file.

Start the backend server:

```bash
npm start
```

### 4. Frontend Setup

Open another terminal:

```bash
cd fronted
npm install
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## API Testing

The REST APIs were tested using Postman to verify CRUD operations and HTTP response status codes.

## Database

MongoDB is used to store task information. Mongoose is used for database connectivity and data modelling.

## Learning Outcomes

- Understanding full-stack web development.
- Working with React components and state management.
- Developing RESTful APIs using Node.js and Express.js.
- Performing CRUD operations.
- Connecting applications with MongoDB.
- Testing APIs using Postman.
- Managing source code using Git and GitHub.

## Author

**Geetha**

B.Tech – Computer Science and Engineering (2025)

GitHub: https://github.com/Geetha-12345

---

**Project:** MERN Stack Task Manager Application


## Application Screenshots

### 1. Homepage
![Homepage](screenshots/01-homepage.png)

### 2. Edit Tasks
![Edit Tasks](screenshots/02-edit-tasks.png)

### 3. Get Tasks API
![Get Tasks](screenshots/03-postman-get-tasks.png)

### 4. Create Task API
![Create Task](screenshots/04-postman-create-task.png)

### 5. Update Task API
![Update Task](screenshots/05-postman-update-task.png)

### 6. Delete Task API
![Delete Task](screenshots/06-postman-delete.task.png)

### 7. GitHub Repository
![GitHub](screenshots/07-github-repository.png)
## AI Development Experience – Code0

Code0 VS Code Extension was used during development to assist with project understanding, code review, validation, debugging, and documentation.

The following activities were performed using Code0:

1. Repository structure analysis.
2. Frontend and backend validation review.
3. API routes and CRUD functionality review.
4. Environment configuration and security review.
5. Code quality and future improvements review.

Detailed Code0 activities are documented in [CODE0-DOCUMENTATION.md](CODE0-DOCUMENTATION.md).
├── CODE0-DOCUMENTATION.md
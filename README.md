# Student Management System

A simple Student Management System built using Node.js, Express.js, SQLite, HTML, CSS and JavaScript.

## Features
- Add new students
- View all student records
- Update student details
- Delete student records
- Input validation
- Store data permanently using SQLite

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- SQLite

## Database
The application uses SQLite to store student records.

The students table contains:
- id
- name
- age

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install the required packages:

   npm install

5. Start the server:

   node server.js

6. Open your browser and visit:

   http://localhost:3000

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /students | View all students |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Author
Nuravi Satam
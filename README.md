# Student REST API

A simple REST API built using Node.js and Express.js to manage student records.

## Features

- GET – Retrieve all students
- POST – Add a new student
- PUT – Update student details
- DELETE – Delete a student
- JSON request and response handling
- 404 error handling for missing students

## Technologies Used

- Node.js
- Express.js
- Postman

## Installation and Setup

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Open the API at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /students | Get all students |
| POST | /students | Add a student |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Status Codes

- 200 – Successful request
- 201 – Student created
- 400 – Invalid or missing input
- 404 – Student not found

## Testing

The API was tested using Postman.

## Author

Nuravi Satam
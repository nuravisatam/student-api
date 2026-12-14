
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to accept JSON data
app.use(express.json());

// Student records
let students = [
    { id: 1, name: "Rahul", age: 21 },
    { id: 2, name: "Priya", age: 22 }
];

// GET - Display all students
app.get('/students', (req, res) => {
    res.status(200).json(students);
});

// POST - Add a new student
app.post('/students', (req, res) => {
    const { name, age } = req.body;

    if (!name || age === undefined) {
        return res.status(400).json({
            message: "Name and age are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age } = req.body;

    if (!name || age === undefined) {
        return res.status(400).json({
            message: "Name and age are required"
        });
    }

    student.name = name;
    student.age = age;

    res.status(200).json(student);
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

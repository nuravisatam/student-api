
const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// GET - Display all students
app.get('/students', (req, res) => {
    const students = db.prepare(
        'SELECT * FROM students'
    ).all();

    res.status(200).json(students);
});

// POST - Add a new student
app.post('/students', (req, res) => {
    const { name, age } = req.body;

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        !Number.isInteger(age) ||
        age < 1 ||
        age > 120
    ) {
        return res.status(400).json({
            message: 'Enter a valid name and age (1-120)'
        });
    }

    const result = db.prepare(
        'INSERT INTO students (name, age) VALUES (?, ?)'
    ).run(name.trim(), age);

    const newStudent = db.prepare(
        'SELECT * FROM students WHERE id = ?'
    ).get(result.lastInsertRowid);

    res.status(201).json(newStudent);
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    if (
        !Number.isInteger(id) ||
        id < 1 ||
        typeof name !== 'string' ||
        !name.trim() ||
        !Number.isInteger(age) ||
        age < 1 ||
        age > 120
    ) {
        return res.status(400).json({
            message: 'Enter a valid ID, name and age (1-120)'
        });
    }

    const result = db.prepare(
        'UPDATE students SET name = ?, age = ? WHERE id = ?'
    ).run(name.trim(), age, id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    const student = db.prepare(
        'SELECT * FROM students WHERE id = ?'
    ).get(id);

    res.status(200).json(student);
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: 'Invalid student ID'
        });
    }

    const result = db.prepare(
        'DELETE FROM students WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    res.status(200).json({
        message: 'Student deleted successfully'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

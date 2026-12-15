// src/studentServer.js: Express and Mongoose server for student registration.
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTML file path (form.html is inside src)
const htmlPath = path.join(__dirname, 'form.html');

// Registration form route
app.get('/studentsform', (req, res) => {
    res.sendFile(htmlPath, (err) => {
        if (err) {
            console.log('HTML file error:', err.message);

            if (!res.headersSent) {
                res.status(500).send('Unable to open form.html');
            }
        }
    });
});

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/database')
    .then(() => {
        console.log('MongoDB connected successfully');

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
            console.log(`Registration form: http://localhost:${PORT}/studentsform`);
        });
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err.message);
    });

// Student Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    roll: {
        type: String,
        required: true,
        trim: true
    },
    branch: {
        type: String,
        required: true,
        trim: true
    }
});

// Database: database
// Collection: niraj
const Student = mongoose.model('Student', studentSchema, 'niraj');

// GET - All students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET - Student by ID
app.get('/students/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST - Register new student
app.post('/students', async (req, res) => {
    try {
        const { name, roll, branch } = req.body;

        if (!name || !roll || !branch) {
            return res.status(400).json({
                message: 'Please fill all fields'
            });
        }

        const student = await Student.create({
            name,
            roll,
            branch
        });

        res.status(201).json({
            message: 'Student registered successfully!',
            student
        });
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// PUT - Update student
app.put('/students/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully!',
            student
        });
    } catch (err) {
        res.status(400).json({
            message: err.message
        });
    }
});

// DELETE - Delete student
app.delete('/students/:id', async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid student ID'
            });
        }

        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully!',
            student
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});

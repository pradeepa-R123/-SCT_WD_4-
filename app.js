const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Task = require('./models/Task');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

mongoose.connect("mongodb://localhost:27017/todoDB");

app.get('/', async (req, res) => {
    const tasks = await Task.find();
    res.render('index', { tasks });
});

app.post('/add', async (req, res) => {
    const newTask = new Task({
        name: req.body.task,
        dueDate: req.body.dueDate
    });
    await newTask.save();
    res.redirect('/');
});

app.post('/delete/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

app.post('/toggle/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);
    task.completed = !task.completed;
    await task.save();
    res.redirect('/');
});

app.post('/update/:id', async (req, res) => {
    await Task.findByIdAndUpdate(req.params.id, {
        name: req.body.task,
        dueDate: req.body.dueDate
    });
    res.redirect('/');
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

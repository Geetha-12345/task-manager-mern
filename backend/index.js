const express = require("express");

const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 5000;

// MongoDB Connection
// MongoDB Connection and Server Startup
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
        process.exit(1);
    }
};

// Home API
app.get("/", (req, res) => {
    res.send("Backend Server Running Successfully");
});

// GET API
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching tasks"
        });
    }
});
app.get("/tasks/:id", async (req, res) => {
    try {
        console.log("GET TASK BY ID ROUTE HIT");
        const id = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid task ID"
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching task"
        });
    }
});
// POST API
app.post("/tasks", async (req, res) => {
    try {
        const { title } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required"
            });
        }

        const newTask = new Task({
            title: title.trim()
        });

        await newTask.save();

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        console.error("POST Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Task already exists"
            });
        }

        res.status(500).json({
            message: "Error creating task"
        });
    }
});


// PUT API
app.put("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, completed } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid Task ID"
            });
        }

        if (title !== undefined &&
            (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({
                message: "Task title cannot be empty"
            });
        }

        if (completed !== undefined &&
            typeof completed !== "boolean") {
            return res.status(400).json({
                message: "Completed must be true or false"
            });
        }

        if (title === undefined && completed === undefined) {
            return res.status(400).json({
                message: "At least one field is required"
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            {
                ...(title !== undefined && { title: title.trim() }),
                ...(completed !== undefined && { completed })
            },
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating task",
            error: error.message
        });
    }
});


 // DELETE API
app.delete("/tasks/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid Task ID"
            });
        }

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting task",
            error: error.message
        });
    }
});
// Start Server
startServer();
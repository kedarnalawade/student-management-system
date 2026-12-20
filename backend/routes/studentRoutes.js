
import express from "express";

import {
    addStudent,
    getStudents,
    getStudent,
    updateStudent,
    deleteStudent
} from "../controllers/studentController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all student routes
router.use(protect);

// Student CRUD APIs
router.post("/", addStudent);
router.get("/", getStudents);
router.get("/:id", getStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;

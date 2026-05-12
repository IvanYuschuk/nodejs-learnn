import { Router } from "express";
import { createStudent, getStudentById, updateStudent } from "../controllers/studentsControllers.js";
import { getStudents, deleteStudent } from "../controllers/studentsControllers.js";

const router = Router();

router.get("/students", getStudents);
router.get("/students/:studentId", getStudentById);
router.post("/students", createStudent);
router.delete("/students/:studentId", deleteStudent);
router.patch("/students/:studentId", updateStudent);

export default router;
import { Router } from "express";
import { getStudentById } from "../controllers/studentsControllers.js";
import { getStudents } from "../controllers/studentsControllers.js";

const router = Router();

router.get("/students", getStudents);
router.get("/students/:studentId", getStudentById);

export default router;
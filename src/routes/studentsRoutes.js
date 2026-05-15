import { Router } from "express";
import { createStudent, getStudentById, updateStudent } from "../controllers/studentsControllers.js";
import { getStudents, deleteStudent } from "../controllers/studentsControllers.js";
import { createStudentSchema, getStudentsSchema, studentIdSchema, updateStudentSchema } from "../validation/studentsValidation.js";
import { celebrate } from "celebrate";

const router = Router();

router.get("/students", celebrate(getStudentsSchema),getStudents);
router.get("/students/:studentId",celebrate(studentIdSchema),  getStudentById);
router.post("/students", celebrate(createStudentSchema), createStudent);
router.delete("/students/:studentId", celebrate(studentIdSchema), deleteStudent);
router.patch("/students/:studentId", celebrate(updateStudentSchema), updateStudent);

export default router;
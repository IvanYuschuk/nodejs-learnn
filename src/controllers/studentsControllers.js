import { Student } from "../models/student.js";
import createHttpError from "http-errors";


export const getStudents = async (req, res) => {
  const students = await Student.find();
  res.status(200).json(students);
};

export const getStudentById = async (req, res) => {
    const { studentId } = req.params;
    console.log(studentId);
    const student = await Student.findById(studentId) ?? null;
    console.log(student);
    if (!student) {
        throw createHttpError(404, 'Student not foundwpomwepomwpoevmwopev');
     }
    res.status(200).json(student);
};

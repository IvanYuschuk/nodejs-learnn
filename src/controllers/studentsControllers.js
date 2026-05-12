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

export const createStudent = async (req, res) => {
  const body = req.body;
  const student = await Student.create(body);
  res.status(201).json(student);
};

export const deleteStudent = async (req, res) => {
  const { studentId } = req.params;
  const student = await Student.findOneAndDelete({ _id: studentId });
  if (!student) {
    throw createHttpError(404, "Student not found");
  };

  res.status(200).json(student);
 }

export const updateStudent = async (req, res) => {
  const { studentId } = req.params;
  const body = req.body;
  const student = await Student.findOneAndUpdate(
    { _id: studentId },
    body,
    { returnDocument: "after" });
  if (!student) {
    throw createHttpError(404, "Student not found");
  };

  res.status(200).json(student);
 }
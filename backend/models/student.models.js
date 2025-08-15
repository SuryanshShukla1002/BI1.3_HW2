import mongoose from "mongoose";

const studentSchema = mongoose.Schema({
  studentRegNo: String,
  studentId: String,
  studentName: String,
  fatherGuardian: String,
  class: String,
  emergencyContact: Number,
  studentProfileIMageUrl: String,
});

const Student = mongoose.model("Student", studentSchema);

export default Student;

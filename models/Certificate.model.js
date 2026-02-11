// models/Certificate.js
import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema({
  studentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Course",
    },
  studentName: {
    type: String,
    required: true,
  },
  courseTitle: {
    type: String,
    required: true,
  },
  instructor: {
    type: String,
    default: "Terralogic Academy",
  },
  CompanyName: {
    type: String,
    default: "Terralogic Academy",
  },
  completionDate: {
    type: String, // could also be Date
    default: () => new Date().toLocaleDateString("en-GB"),
  },
  joinedDate: {
    type: String,
    default: () => new Date().toLocaleDateString("en-GB"),
  },
  certificateId: {
    type: String,
    unique: true,
    required: true,
  },
  status: {
    type: String,
    enum: ["completed", "pending", "invalid"],
    default: "completed",
  },
}, { timestamps: true });

export default mongoose.model("Certificate", CertificateSchema);

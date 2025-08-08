const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  // Personal Information
  personalInfo: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    university: { type: String, required: true },
    major: { type: String, required: true },
  },

  // Skills
  selectedSkills: {
    programming: [String],
    tools: [String],
    languages: [String],
  },

  // Department Preferences
  departmentPreferences: {
    type: Map,
    of: String,
  },

  // Additional Info
  motivation: String,

  // System Fields
  status: {
    type: String,
    enum: ["pending", "under_review", "assigned", "rejected"],
    default: "pending",
  },
  assignedDepartment: {
    type: String,
    default: null,
  },

  // Timestamps
  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Application", ApplicationSchema);

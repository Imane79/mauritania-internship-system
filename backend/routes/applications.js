const express = require("express");
const router = express.Router();
const Application = require("../models/Application");

// POST /api/applications - Save new application
router.post("/", async (req, res) => {
  try {
    console.log("Received application data:", req.body);

    // Create new application from form data
    const applicationData = {
      personalInfo: {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        phone: req.body.phone,
        university: req.body.university,
        major: req.body.major,
      },
      selectedSkills: {
        programming: req.body.selectedSkills?.programming || [],
        tools: req.body.selectedSkills?.tools || [],
        languages: req.body.selectedSkills?.languages || [],
      },
      departmentPreferences: req.body.departmentPreferences || {},
      motivation: req.body.motivation || "",
    };

    // Save to database
    const newApplication = new Application(applicationData);
    const savedApplication = await newApplication.save();

    console.log("Application saved successfully:", savedApplication._id);

    // Send success response
    res.status(201).json({
      success: true,
      message: "Application submitted successfully!",
      applicationId: savedApplication._id,
      data: savedApplication,
    });
  } catch (error) {
    console.error("Error saving application:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit application",
      error: error.message,
    });
  }
});

// GET /api/applications - Get all applications (for admin)
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().sort({ submittedAt: -1 });
    res.json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
      error: error.message,
    });
  }
});

module.exports = router;

const Application = require("../models/Application");
const Job = require("../models/Job");
const { validationResult } = require("express-validator");

exports.createApplication = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const existingJob = await Job.findById(req.body.jobId);
    if (!existingJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    const application = new Application(req.body);
    await application.save();
    res.status(201).json(application);
  } catch (error) {
    res.status(400).json({ message: "Failed to submit application" });
  }
};

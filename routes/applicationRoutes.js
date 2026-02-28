const express = require("express");
const { body } = require("express-validator");
const { createApplication } = require("../controllers/applicationController");

const router = express.Router();

router.post("/",
  [
    body("jobId").notEmpty().withMessage("Job id is required"),
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("resumeLink").isURL().withMessage("Valid resume link is required"),
    body("coverNote").optional().isString().withMessage("Cover note must be text")
  ],
  createApplication
);

module.exports = router;
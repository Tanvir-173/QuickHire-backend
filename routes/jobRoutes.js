const express = require("express");
const { body } = require("express-validator");
const {
  getJobs,
  getJobById,
  createJob,
  deleteJob
} = require("../controllers/jobController");

const router = express.Router();

router.get("/", getJobs);
router.get("/:id", getJobById);

router.post("/",
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("company").notEmpty().withMessage("Company is required"),
    body("location").notEmpty().withMessage("Location is required"),
    body("category").notEmpty().withMessage("Category is required"),
    body("description").notEmpty().withMessage("Description is required")
  ],
  createJob
);

router.delete("/:id", deleteJob);

module.exports = router;

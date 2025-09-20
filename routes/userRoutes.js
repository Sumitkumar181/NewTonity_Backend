const express = require("express");
const { createUser } = require("../controller/userController");
const { body } = require("express-validator");
const router = express.Router();

router
  .route("/")
  .post(
    [
      body("firstName").notEmpty().withMessage("First Name is required"),
      body("lastName").notEmpty().withMessage("Last Name is required"),
      body("email").isEmail().withMessage("Valid email is required"),
      body("number").notEmpty().withMessage("Phone number is required"),
    ],
    createUser
  );

module.exports = router;

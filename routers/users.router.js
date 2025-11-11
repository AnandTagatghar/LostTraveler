const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const {
  validateSignUpFormSchema,
  validateLogInFormSchema,
  saveRedirectUrl,
} = require("../middleware");
const Users = require("../models/users.model");
const passport = require("passport");
const userController = require("../controllers/users.controller");

const router = express.Router();

router
  .route("/signup")
  .get(wrapAsync(userController.signUpPage))
  .post(validateSignUpFormSchema, wrapAsync(userController.signUp));

router
  .route("/login")
  .get(wrapAsync(userController.logInPage))
  .post(
    saveRedirectUrl,
    validateLogInFormSchema,
    passport.authenticate("local", {
      failureFlash: true,
      failureRedirect: "/login",
    }),
    wrapAsync(userController.logIn)
  );

router.route("/logout").get(wrapAsync(userController.logOut));

module.exports = router;

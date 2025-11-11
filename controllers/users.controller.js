const Users = require("../models/users.model");

const userController = {
  signUpPage: async (req, res) => {
    res.render("signUpPage");
  },

  signUp: async (req, res, next) => {
    try {
      const { username, email, password } = req.body.user;

      const newUser = new Users({
        username,
        email,
      });

      const registeredUser = await Users.register(newUser, password);

      req.login(registeredUser, (err) => {
        if (err) {
          return next(err);
        }

        req.flash("success", "Welcome to LostTraveler");
        res.redirect("/listings");
      });
    } catch (error) {
      req.flash("error", error.message);
      res.redirect("/signup");
    }
  },

  logInPage: async (_, res) => {
    res.render("loginPage");
  },

  logIn: async (req, res, next) => {
    req.flash("success", "Welcome back to LostTraveler!");
    res.redirect(res.locals.redirectUrl || "/listings");
  },

  logOut: async (req, res, next) => {
    req.logout((err) => {
      if (err) return next();

      req.flash("success", "Logout success!, Thank you for visiting!");
      res.redirect("/login");
    });
  },
};

module.exports = userController;

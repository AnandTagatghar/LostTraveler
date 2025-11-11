const express = require("express");
const path = require("path");
const engin = require("ejs-mate");
const methodOverride = require("method-override");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");
const listingsRouter = require("./routers/listings.router");
const reviewsRouter = require("./routers/reviews.router");
const usersRouter = require("./routers/users.router");
const { validateListingID } = require("./middleware");
const passport = require("passport");
const passportLocalStrategy = require("passport-local");
const Users = require("./models/users.model");
const { dbName } = require("./constants");

const app = express();

const secret = process.env.SECRET;

app.use(methodOverride("_method"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.engine("ejs", engin);

const dbUrl = process.env.MONGODB_URL + dbName;

app.use(
  session({
    store: MongoStore.create({
      mongoUrl: dbUrl,
      crypto: {
        secret: process.env.SECRET,
      },
      touchAfter: 24 * 3600,
    }),
    secret,
    saveUninitialized: true,
    resave: false,
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      secure: false,
    },
  })
);
app.use(flash());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(passport.initialize());
app.use(passport.session());

passport.use(
  new passportLocalStrategy({ usernameField: "email" }, Users.authenticate())
);

passport.serializeUser(Users.serializeUser());
passport.deserializeUser(Users.deserializeUser());

app.use((req, res, next) => {
  res.locals.errorMsg = req.flash("error");
  res.locals.successMsg = req.flash("success");
  res.locals.currentUser = req.user;

  next();
});

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", validateListingID, reviewsRouter);
app.use("/", usersRouter);

app.use((req, res, next) => {
  res.status(404).send("Oops! The page you are looking for does not exist.");
});

app.use((err, req, res, next) => {
  req.flash("error", err.message);
  res.redirect("/listings");
});

module.exports = app;

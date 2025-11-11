const Listings = require("./models/listings.model");
const Reviews = require("./models/reviews.model");
const { createNewListing, showListing } = require("./schemas/listings.schema");
const { reviewListing, reviewIdSchema } = require("./schemas/reviews.schema");
const { signUpFormSchema, loginFormSchema } = require("./schemas/users.schema");

module.exports.validateListingAllFields = (req, res, next) => {
  const { error } = createNewListing.validate(req.body);

  if (error) {
    res.locals.error = error.details[0].message;
    return res.status(404).send(error.details[0].message);
  }

  next();
};

module.exports.validateListingID = (req, res, next) => {
  const { error } = showListing.validate(req.params);

  if (error) {
    res.locals.error = error.details[0].message;
    return res.status(404).send(error.details[0].message);
  }

  next();
};

module.exports.validateReviewSchema = (req, res, next) => {
  const { error } = reviewListing.validate(req.body);

  if (error) {
    res.locals.error = error.details[0].message;
    return res.status(404).send(error.details[0].message);
  }

  next();
};

module.exports.validateReviewIdSchema = (req, res, next) => {
  const { error } = reviewIdSchema.validate(req.params);
  if (error) {
    res.locals.error = error.details[0].message;
    return res.status(404).send(error.details[0].message);
  }

  next();
};

module.exports.validateSignUpFormSchema = (req, res, next) => {
  const { error } = signUpFormSchema.validate(req.body);

  if (error) {
    res.locals.error = error.details[0].message;
    return res.status(404).send(error.details[0].message);
  }

  next();
};

module.exports.validateLogInFormSchema = (req, res, next) => {
  const { error } = loginFormSchema.validate(req.body);

  if (error) {
    res.locals.error = error.details[0].message;
    return res.status(404).send(error.details[0].message);
  }

  next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }

  next();
};

module.exports.isloggedIn = (req, res, next) => {
  if (req.isAuthenticated()) {
    next();
  } else {
    req.flash("error", "Please login to access!");
    req.session.redirectUrl = req.originalUrl;

    return res.redirect("/login");
  }
};

module.exports.isOwner = async (req, res, next) => {
  const { id } = req.params;

  const listing = await Listings.findById(id);

  if (!listing.owner.equals(req.user._id)) {
    req.flash("error", "Your are now owner of this listing!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

module.exports.isReviewOwner = async (req, res, next) => {
  const { reviewId } = req.params;

  const review = await Reviews.findById(reviewId);

  if (!review) {
    req.flash("error", "Review not found!");
    return res.redirect(`/listings/${id}`);
  }

  if (!review.owner.equals(req.user._id)) {
    req.flash("error", "Your are not the owner of the review!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

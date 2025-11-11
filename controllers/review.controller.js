const Listings = require("../models/listings.model");
const Reviews = require("../models/reviews.model");
const ExError = require("../utils/ExError");

const reviewController = {
  newReview: async (req, res, next) => {
    const { comment, rating } = req.body.review;
    const { id } = req.params;

    const listing = await Listings.findById(id);

    if (!listing) throw new ExError("Listing not found!", 404);

    const review = new Reviews({
      comment,
      rating,
      owner: req.user._id,
    });

    listing.reviews.push(review._id);

    await listing.save();
    await review.save();

    req.flash("success", "Review added successfully!");
    res.redirect(`/listings/${id}`);
  },

  editReview: async (req, res, next) => {
    const { comment, rating } = req.body.review;
    const { id, reviewId } = req.params;

    const review = await Reviews.findByIdAndUpdate(
      reviewId,
      {
        comment,
        rating,
      },
      { validate: true, new: true }
    );

    if (!review) throw new ExError("Review not found!");

    req.flash("success", "Review updated successfully!");
    res.redirect(`/listings/${id}`);
  },

  editReviewPage: async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Reviews.findById(reviewId);

    if (!review) throw new ExError("Review not found!", 404);

    res.render("editReview", { review, listingId: id });
  },

  deleteReview: async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Reviews.findByIdAndDelete(reviewId);

    if (!review) throw new ExError("Review not found!", 404);

    await Listings.findByIdAndUpdate(id, {
      $pull: {
        reviews: review._id,
      },
    });

    req.flash("success", "Review deleted successfully!");
    res.redirect(`/listings/${id}`);
  },
};

module.exports = reviewController;

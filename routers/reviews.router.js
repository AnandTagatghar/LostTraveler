const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const {
  validateReviewSchema,
  validateReviewIdSchema,
  isloggedIn,
  isReviewOwner,
} = require("../middleware");
const reviewController = require("../controllers/review.controller");

const router = express.Router({ mergeParams: true });

router
  .route("/")
  .post(
    validateReviewSchema,
    isloggedIn,
    wrapAsync(reviewController.newReview)
  );

router
  .route("/:reviewId")
  .patch(
    validateReviewIdSchema,
    isloggedIn,
    isReviewOwner,
    wrapAsync(reviewController.editReview)
  )
  .get(
    validateReviewIdSchema,
    isloggedIn,
    wrapAsync(reviewController.editReviewPage)
  )
  .delete(
    validateReviewIdSchema,
    isloggedIn,
    isReviewOwner,
    wrapAsync(reviewController.deleteReview)
  );

module.exports = router;

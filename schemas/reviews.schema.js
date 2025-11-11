const joi = require("joi");

module.exports.reviewListing = joi.object({
  review: joi
    .object({
      comment: joi.string().min(10).required(),
      rating: joi.number().min(0).max(5).required(),
    })
    .required(),
});

module.exports.reviewIdSchema = joi.object({
  reviewId: joi.string().length(24).required(),
}).unknown(true);
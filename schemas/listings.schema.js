const joi = require("joi");

module.exports.createNewListing = joi.object({
  listing: joi
    .object({
      title: joi.string().min(2).required(),
      description: joi.string().min(2).required(),
      category: joi
        .string()
        .valid(
          "Trending",
          "Mountains",
          "Iconic Cities",
          "Farms",
          "Castles",
          "Amazing Pools",
          "Camping",
          "Rooms"
        )
        .allow("", null)
        .optional(),
      imageUrl: joi.string().allow("", null).optional(),
      price: joi.number().min(0).required(),
      location: joi.string().required(),
      country: joi.string().required(),
    })
    .required(),
});

module.exports.showListing = joi.object({
  id: joi.string().length(24).required(),
});

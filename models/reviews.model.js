const { Schema, model } = require("mongoose");

const reviewSchema = new Schema({
  comment: {
    type: String,
    trim: true,
    required: [true, "Please provide comment!"],
  },
  rating: {
    type: Number,
    default: 1,
    min: 0,
    required: [true, "Please provide rating"],
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

const Reviews = model("Review", reviewSchema);

module.exports = Reviews;

const { Schema, model } = require("mongoose");
const Reviews = require("./reviews.model");

const listingSchema = new Schema({
  title: {
    type: String,
    trim: true,
    required: [true, "Please provide title!"],
    set: (value) => {
      return value.at(0).toUpperCase() + value.slice(1).toLowerCase();
    },
  },
  description: {
    type: String,
    trim: true,
    required: [true, "Please provide description!"],
    set: (value) => {
      return value.at(0).toUpperCase() + value.slice(1);
    },
  },
  image: {
    fileName: {
      type: String,
      trim: true,
    },
    url: {
      type: String,
      trim: true,
      default:
        "https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
      set: (value) => {
        return value == ""
          ? "https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900"
          : value;
      },
    },
  },
  price: {
    type: Number,
    min: 0,
    required: [true, "Please provide price!"],
  },
  location: {
    type: String,
    trim: true,
    default: "Hyderabad, India",
    required: [true, "Please provide location!"],
  },
  country: {
    type: String,
    default: "India",
    trim: true,
    required: [true, "Please provide country!"],
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  category: {
    type: String,
    trim: true,
    enum: [
      "Mountains",
      "Rooms",
      "Amazing Pools",
      "Castles",
      "Camping",
      "Trending",
      "Farms",
      "Iconic Cities",
    ],
    default: "Trending",
  },
});

listingSchema.post("findOneAndDelete", async function (data) {
  await Reviews.deleteMany({ _id: { $in: data.reviews } });
});

const Listings = model("Listing", listingSchema);

module.exports = Listings;

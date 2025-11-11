const { connect } = require("mongoose");
const Listings = require("../models/listings.model");
const { data } = require("../data/SampleData");

module.exports.dbConnect = async function dbConnect(dbUrl) {
  try {
    await connect(dbUrl);
    console.log(`Mongo DB connection succerss`);

    const listings = await Listings.find({});

    if (listings.length == 0) {
      const categoryValues = [
        "Mountains",
        "Iconic Cities",
        "Rooms",
        "Amazing Pools",
        "Farms",
        "Castles",
        "Camping",
        "Trending",
      ];

      const newData = data.map((listing) => {
        const random = Math.floor(Math.random() * 8);
        return {
          ...listing,
          owner: "6913255a833140f72563e1b8",
          category: categoryValues[random],
        };
      });
      await Listings.insertMany(newData);
    }
  } catch (error) {
    console.log(error.message);
    console.error(`Mongo DB connection failed.`);
    process.exit();
  }
};

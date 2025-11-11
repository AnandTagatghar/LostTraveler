const { cloudinary } = require("../config/cloudConfig");
const Listings = require("../models/listings.model");
const ExError = require("../utils/ExError");

const listingController = {
  allListings: async (req, res, next) => {
    const { filter, q } = req.query;

    if (filter != undefined) {
      const listings = await Listings.find({ category: filter });

      if (listings.length == 0) throw new ExError("Listings not found!", 404);

      return res.render("index", { listings });
    }

    if (q != undefined) {
      const listings = await Listings.find({
        category: { $regex: q, $options: "i" },
      });

      if (listings.length == 0) throw new ExError("Listings not found!", 404);

      return res.render("index", { listings });
    }

    const listings = await Listings.find({});

    if (listings.length == 0) throw new ExError("Listings not found!", 404);

    return res.render("index", { listings });
  },

  newListingPage: async (req, res, next) => {
    res.render("newListing");
  },

  newListing: async (req, res, next) => {
    const { title, description, price, location, country, category } =
      req.body.listing;

    const listing = new Listings({
      title,
      description,
      price,
      ...(typeof req.file !== "undefined"
        ? {
            image: {
              url: req.file.path,
              fileName: req.file.filename,
            },
          }
        : {}),
      location,
      country,
      owner: req.user._id,
      category,
    });

    await listing.save();

    req.flash("success", "Listing created successfully!");
    res.redirect("/listings");
  },

  showListingPage: async (req, res, next) => {
    const { id } = req.params;

    const listing = await Listings.findById(id)
      .populate({
        path: "reviews",
        populate: {
          path: "owner",
        },
      })
      .populate({
        path: "owner",
      });

    if (!listing) throw new ExError("Listing not found!", 404);

    res.render("showListing", { listing });
  },

  deleteListing: async (req, res, next) => {
    const { id } = req.params;

    const listing = await Listings.findByIdAndDelete(id);

    await cloudinary.uploader.destroy(listing.image.fileName);

    req.flash("success", "Listing deleted successfully");
    res.redirect("/listings");
  },

  editListing: async (req, res, next) => {
    const { title, description, price, location, country, category } =
      req.body.listing;

    const { id } = req.params;

    const editListing = await Listings.findByIdAndUpdate(
      id,
      {
        title,
        description,
        price,
        location,
        country,
        category,
      },
      { validate: true, new: true }
    );

    if (typeof req.file !== "undefined") {
      await cloudinary.uploader.destroy(editListing.image.fileName);

      editListing.image = { url: req.file.path, fileName: req.file.filename };

      await editListing.save();
    }

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${editListing._id}`);
  },

  editListingPage: async (req, res, next) => {
    const { id } = req.params;

    const listing = await Listings.findById(id);

    if (!listing) throw new ExError("Listing not found!", 404);

    listing.image.url = listing.image.url.replace(
      "/upload",
      "/upload/c_thumb,c_scale,h_110,w_110"
    );

    res.render("editListing", { listing });
  },
};

module.exports = listingController;

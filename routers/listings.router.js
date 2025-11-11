const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const {
  validateListingAllFields,
  validateListingID,
  isloggedIn,
} = require("../middleware");
const listingController = require("../controllers/listings.controller");
const multer = require("multer");
const { storage } = require("../config/cloudConfig");
const upload = multer({ storage });

const router = express.Router();

router.get("/", wrapAsync(listingController.allListings));

router
  .route("/new")
  .get(isloggedIn, wrapAsync(listingController.newListingPage))
  .post(
    isloggedIn,
    validateListingAllFields,
    upload.single("listing[imageUrl]"),
    wrapAsync(listingController.newListing)
  );

router
  .route("/:id")
  .get(validateListingID, wrapAsync(listingController.showListingPage))
  .delete(validateListingID, wrapAsync(listingController.deleteListing))
  .patch(
    validateListingAllFields,
    validateListingID,
    upload.single("listing[imageUrl]"),
    wrapAsync(listingController.editListing)
  );

router
  .route("/edit/:id")
  .get(validateListingID, wrapAsync(listingController.editListingPage));

module.exports = router;

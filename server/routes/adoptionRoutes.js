const express = require("express");
const router = express.Router();

const {
  createAdoption,
  getAdoptions,
  getAdoptionById,
  updateAdoption,
  deleteAdoption,
  getMyRequests,
  getPetAdopter,
} = require("../controllers/adoptionController");

const {
  protect,
} = require("../middleware/authMiddleware");

// Create Adoption
router.post("/", protect, createAdoption);

// My Requests
router.get(
  "/my-requests",
  protect,
  getMyRequests
);

// Get Approved Adopter For Pet
router.get(
  "/pet/:petId",
  protect,
  getPetAdopter
);

// Get All Adoptions
router.get(
  "/",
  protect,
  getAdoptions
);

// Get Adoption By ID
router.get(
  "/:id",
  protect,
  getAdoptionById
);

// Update Adoption
router.put(
  "/:id",
  protect,
  updateAdoption
);

// Delete Adoption
router.delete(
  "/:id",
  protect,
  deleteAdoption
);

module.exports = router;
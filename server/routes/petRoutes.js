const express = require("express");
const router = express.Router();

const {
  addPet,
  getPets,
  getPetById,
  updatePet,
  deletePet,
} = require("../controllers/petController");

const {
  protect,
} = require("../middleware/authMiddleware");

// Add Pet
router.post("/", protect, addPet);

// Get All Pets
router.get("/", protect, getPets);

// Get Pet By ID
router.get("/:id", protect, getPetById);

// Update Pet
router.put("/:id", protect, updatePet);

// Delete Pet
router.delete("/:id", protect, deletePet);

module.exports = router;
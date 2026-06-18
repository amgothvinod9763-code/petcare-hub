const Pet = require("../models/pet");

// Add Pet
const addPet = async (req, res) => {
  try {
    const {
  name,
  species,
  breed,
  age,
  gender,
  image,
  location,
  description,
  vaccinated,
  ownerPhone,
  adoptionFee,
} = req.body;

const pet = await Pet.create({
  owner: req.user.id,
  name,
  species,
  breed,
  age,
  gender,
  image: image || "",
  location,
  description,
  vaccinated,
  ownerPhone,
  adoptionFee,
});

    res.status(201).json({
      message: "Pet added successfully",
      pet,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Pets
const getPets = async (req, res) => {
  try {
    const pets = await Pet.find()
      .populate("owner", "name email");

    res.status(200).json(pets);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Pet By ID
const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id)
      .populate("owner", "name email");

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    res.status(200).json(pet);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Pet
const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    // Owner OR Admin only
    if (
      pet.owner.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized to edit this pet",
      });
    }

    const updatedPet =
      await Pet.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json({
      message: "Pet updated successfully",
      pet: updatedPet,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Pet
const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    // Owner OR Admin only
    if (
      pet.owner.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized to delete this pet",
      });
    }

    await Pet.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Pet deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addPet,
  getPets,
  getPetById,
  updatePet,
  deletePet,
};
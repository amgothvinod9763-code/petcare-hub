const Adoption = require("../models/adoption");
const Pet = require("../models/pet");

// Create Adoption
const createAdoption = async (req, res) => {
  try {
    const {
      petId,
      phone,
      address,
      message,
    } = req.body;

    const pet = await Pet.findById(petId);

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    if (pet.status === "Adopted") {
      return res.status(400).json({
        message: "Pet already adopted",
      });
    }

    const existingRequest =
      await Adoption.findOne({
        pet: petId,
        requester: req.user.id,
      });

    if (existingRequest) {
      return res.status(400).json({
        message:
          "You already submitted a request for this pet",
      });
    }

    const adoption =
      await Adoption.create({
        pet: petId,
        requester: req.user.id,
        phone,
        address,
        message,
      });

    res.status(201).json({
      message:
        "Adoption request created",
      adoption,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Get All Adoptions
const getAdoptions = async (req, res) => {
  try {

const adoptions = await Adoption.find()
  .populate({
    path: "pet",
    populate: {
      path: "owner",
      select: "name email",
    },
  })
  .populate("requester", "name email")
  .sort({ createdAt: -1 });

    res.status(200).json(adoptions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Adoption By ID
const getAdoptionById = async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id)
      .populate("pet")
      .populate("requester", "name email");

    if (!adoption) {
      return res.status(404).json({
        message: "Adoption not found",
      });
    }

    res.status(200).json(adoption);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Adoption
const updateAdoption = async (req, res) => {
  try {
    const adoption = await Adoption.findById(
      req.params.id
    );

    if (!adoption) {
      return res.status(404).json({
        message: "Adoption not found",
      });
    }

    adoption.status = req.body.status;

    if (req.body.status === "Approved") {
      adoption.approvedAt = new Date();

      // Mark pet as adopted
      await Pet.findByIdAndUpdate(
        adoption.pet,
        {
          status: "Adopted",
        }
      );

      // Reject all other requests
      await Adoption.updateMany(
        {
          pet: adoption.pet,
          _id: { $ne: adoption._id },
        },
        {
          status: "Rejected",
        }
      );
    }

    await adoption.save();

    res.status(200).json({
      message: `Request ${req.body.status}`,
      adoption,
    });
  } catch (error) {
    console.log("UPDATE ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Adoption
const deleteAdoption = async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id);

    if (!adoption) {
      return res.status(404).json({
        message: "Adoption not found",
      });
    }

    await adoption.deleteOne();

    res.status(200).json({
      message: "Adoption deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get My Adoption Requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await Adoption.find({
      requester: req.user.id,
    }).populate({
      path: "pet",
      populate: {
        path: "owner",
        select: "name email",
      },
    });

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getPetAdopter = async (req, res) => {
  try {
    const adoption =
      await Adoption.findOne({
        pet: req.params.petId,
        status: "Approved",
      }).populate(
        "requester",
        "name email"
      );

    if (!adoption) {
      return res.json(null);
    }

    res.status(200).json(adoption);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createAdoption,
  getAdoptions,
  getAdoptionById,
  updateAdoption,
  deleteAdoption,
  getMyRequests,
  getPetAdopter,
};
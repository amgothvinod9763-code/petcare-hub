const User = require("../models/user");
const Pet = require("../models/pet");
const Adoption = require("../models/adoption");

// Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalPets = await Pet.countDocuments();

    const totalRequests =
      await Adoption.countDocuments();

    const approvedRequests =
      await Adoption.countDocuments({
        status: "Approved",
      });

    const pendingRequests =
      await Adoption.countDocuments({
        status: "Pending",
      });

    const rejectedRequests =
      await Adoption.countDocuments({
        status: "Rejected",
      });

    res.status(200).json({
      totalUsers,
      totalPets,
      totalRequests,
      approvedRequests,
      pendingRequests,
      rejectedRequests,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// My Adoption Requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await Adoption.find({
      requester: req.user.id,
    }).populate("pet");

    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
  getMyRequests,
};
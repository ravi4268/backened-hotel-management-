const RooftopClub = require("../models/RooftopClub");

const createRooftopClub = async (req, res) => {
  try {
    const data = await RooftopClub.create(req.body);

    res.status(201).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getRooftopClubs = async (req, res) => {
  try {
    const data = await RooftopClub.find();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getRooftopClubById = async (req, res) => {
  try {
    const data = await RooftopClub.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Rooftop club not found",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateRooftopClub = async (req, res) => {
  try {
    const data = await RooftopClub.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Rooftop club not found",
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteRooftopClub = async (req, res) => {
  try {
    const data = await RooftopClub.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Rooftop club not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Rooftop club deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createRooftopClub,
  getRooftopClubs,
  getRooftopClubById,
  updateRooftopClub,
  deleteRooftopClub,
};

const BathroomSuite = require("../models/BathroomSuite");

const createBathroomSuite = async (req, res) => {
  try {
    const data = await BathroomSuite.create(req.body);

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

const getBathroomSuites = async (req, res) => {
  try {
    const data = await BathroomSuite.find();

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

const getBathroomSuiteById = async (req, res) => {
  try {
    const data = await BathroomSuite.findById(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Bathroom suite not found",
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

const updateBathroomSuite = async (req, res) => {
  try {
    const data = await BathroomSuite.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Bathroom suite not found",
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

const deleteBathroomSuite = async (req, res) => {
  try {
    const data = await BathroomSuite.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Bathroom suite not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Bathroom suite deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBathroomSuite,
  getBathroomSuites,
  getBathroomSuiteById,
  updateBathroomSuite,
  deleteBathroomSuite,
};

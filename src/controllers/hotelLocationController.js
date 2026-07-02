const HotelLocation = require("../models/HotelLocation");

const createHotelLocation = async (req, res) => {
  try {
    const data = await HotelLocation.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getHotelLocations = async (req, res) => {
  try {
    const data = await HotelLocation.find();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getHotelLocationById = async (req, res) => {
  try {
    const data = await HotelLocation.findById(req.params.id);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateHotelLocation = async (req, res) => {
  try {
    const data = await HotelLocation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteHotelLocation = async (req, res) => {
  try {
    await HotelLocation.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
    createHotelLocation,
    getHotelLocations,
    getHotelLocationById,
    updateHotelLocation,
    deleteHotelLocation
}
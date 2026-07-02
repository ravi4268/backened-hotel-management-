const GameZone = require("../models/GameZone");

const createGameZone = async (req, res) => {
  try {
    const data = await GameZone.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getGameZones = async (req, res) => {
  try {
    const data = await GameZone.find();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getGameZoneById = async (req, res) => {
  try {
    const data = await GameZone.findById(req.params.id);
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateGameZone = async (req, res) => {
  try {
    const data = await GameZone.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteGameZone = async (req, res) => {
  try {
    await GameZone.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = {
  createGameZone,
  getGameZones,
  getGameZoneById,
  updateGameZone,
  deleteGameZone
}
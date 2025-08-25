const staffService = require('../../services/staffService');

async function getAllStaff(req, res) {
  try {
    const staff = await staffService.getAllStaff();
    res.json(staff);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function createStaff(req, res) {
  try {
    const newStaff = await staffService.createStaff(req.body);
    res.status(201).json(newStaff);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function getStaffById(req, res) {
  try {
    const staff = await staffService.getStaffById(req.params.id);
    if (staff) {
      res.json(staff);
    } else {
      res.status(404).json({ message: 'Staff not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function updateStaff(req, res) {
  try {
    const updatedStaff = await staffService.updateStaff(req.params.id, req.body);
    res.json(updatedStaff);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

async function deleteStaff(req, res) {
  try {
    await staffService.deleteStaff(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getAllStaff,
  createStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
};

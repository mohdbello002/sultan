const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');

// GET all staff
router.get('/', staffController.getAllStaff);

// POST a new staff member
router.post('/', staffController.createStaff);

// GET a single staff member by ID
router.get('/:id', staffController.getStaffById);

// PUT to update a staff member by ID
router.put('/:id', staffController.updateStaff);

// DELETE a staff member by ID
router.delete('/:id', staffController.deleteStaff);

module.exports = router;

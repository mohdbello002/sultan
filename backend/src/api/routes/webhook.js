const express = require('express');
const router = express.Router();
const webhookController = require('../controllers/webhookController');

// POST endpoint for receiving data from an external service
router.post('/ai', webhookController.handleWebhook);

module.exports = router;

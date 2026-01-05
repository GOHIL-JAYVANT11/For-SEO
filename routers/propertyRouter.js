const express = require('express');
const router = express.Router();
const PropertyDetails = require('../models/propertydetails');

// Fetch all property data
router.get('/properties', async (req, res) => {
  try {
    const properties = await PropertyDetails.find();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

'use strict';

const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

router.get('/site-data', publicController.getSiteData);
router.post('/contact', publicController.submitContact);

module.exports = router;

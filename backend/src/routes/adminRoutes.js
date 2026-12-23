'use strict';

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.use(authenticate);

router.get('/overview', adminController.getOverview);
router.post('/upload', upload.single('image'), adminController.uploadImage);

// Settings
router.get('/settings', adminController.listSettings);
router.put('/settings/:key', adminController.updateSetting);

// Media Slots (Photo Frames)
router.get('/media-slots', adminController.listMediaSlots);
router.post('/media-slots', adminController.createMediaSlot);
router.put('/media-slots/:id', adminController.updateMediaSlot);
router.delete('/media-slots/:id/image', adminController.clearMediaSlotImage);
router.delete('/media-slots/:id', adminController.deleteMediaSlot);

// Programs
router.get('/programs', adminController.listPrograms);
router.post('/programs', adminController.createProgram);
router.put('/programs/:id', adminController.updateProgram);
router.delete('/programs/:id', adminController.deleteProgram);

// Initiatives
router.get('/initiatives', adminController.listInitiatives);
router.post('/initiatives', adminController.createInitiative);
router.put('/initiatives/:id', adminController.updateInitiative);
router.delete('/initiatives/:id', adminController.deleteInitiative);

// Posts
router.get('/posts', adminController.listPosts);
router.post('/posts', adminController.createPost);
router.put('/posts/:id', adminController.updatePost);
router.delete('/posts/:id', adminController.deletePost);

// Regional Stats
router.get('/regional-stats', adminController.listRegionalStats);
router.put('/regional-stats/:id', adminController.updateRegionalStat);

// Partners
router.get('/partners', adminController.listPartners);
router.post('/partners', adminController.createPartner);
router.put('/partners/:id', adminController.updatePartner);
router.delete('/partners/:id', adminController.deletePartner);

// Messages
router.get('/messages', adminController.listMessages);
router.patch('/messages/:id', adminController.updateMessage);
router.delete('/messages/:id', adminController.deleteMessage);

module.exports = router;

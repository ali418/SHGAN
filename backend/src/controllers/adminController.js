'use strict';

const {
  SiteSetting,
  Program,
  Initiative,
  Post,
  MediaSlot,
  RegionalStat,
  Partner,
  ContactMessage,
} = require('../models');

const slugify = (str = '') =>
  str
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-') || `item-${Date.now()}`;

exports.getOverview = async (_req, res, next) => {
  try {
    const [programs, initiatives, posts, mediaSlots, regionalStats, partners, unreadMessages, totalMessages] =
      await Promise.all([
        Program.count(),
        Initiative.count(),
        Post.count(),
        MediaSlot.findAll(),
        RegionalStat.findAll(),
        Partner.count(),
        ContactMessage.count({ where: { status: 'unread' } }),
        ContactMessage.count(),
      ]);

    const filledSlots = mediaSlots.filter((m) => Boolean(m.image_url)).length;
    const emptySlots = mediaSlots.length - filledSlots;
    const totalStructures = regionalStats.reduce((sum, r) => sum + (r.total_structures || 0), 0);

    return res.json({
      counts: {
        programs,
        initiatives,
        posts,
        partners,
        unreadMessages,
        totalMessages,
        mediaSlotsTotal: mediaSlots.length,
        mediaSlotsFilled: filledSlots,
        mediaSlotsEmpty: emptySlots,
        totalStructures,
      },
    });
  } catch (err) {
    return next(err);
  }
};

exports.uploadImage = (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided' });
  }
  const url = `/uploads/${req.file.filename}`;
  return res.status(201).json({ url, filename: req.file.filename });
};

// Site Settings
exports.listSettings = async (_req, res, next) => {
  try {
    const rows = await SiteSetting.findAll({ order: [['group_name', 'ASC'], ['key', 'ASC']] });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.updateSetting = async (req, res, next) => {
  try {
    const { key } = req.params;
    const { value_ar, value_en } = req.body || {};
    const [setting, created] = await SiteSetting.findOrCreate({
      where: { key },
      defaults: { key, value_ar, value_en, group_name: req.body.group_name || 'general' },
    });
    if (!created) {
      await setting.update({ value_ar, value_en });
    }
    return res.json(setting);
  } catch (err) {
    return next(err);
  }
};

// Media Slots (Photo Frames)
exports.listMediaSlots = async (_req, res, next) => {
  try {
    const slots = await MediaSlot.findAll({ order: [['display_order', 'ASC']] });
    return res.json(slots);
  } catch (err) {
    return next(err);
  }
};

exports.updateMediaSlot = async (req, res, next) => {
  try {
    const slot = await MediaSlot.findByPk(req.params.id);
    if (!slot) return res.status(404).json({ error: 'Media slot not found' });

    const allowed = [
      'title_ar',
      'title_en',
      'placeholder_hint_ar',
      'placeholder_hint_en',
      'image_url',
      'alt_ar',
      'alt_en',
      'consent_verified',
      'safeguarding_note',
      'display_order',
    ];
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    await slot.update(updates);
    return res.json(slot);
  } catch (err) {
    return next(err);
  }
};

exports.clearMediaSlotImage = async (req, res, next) => {
  try {
    const slot = await MediaSlot.findByPk(req.params.id);
    if (!slot) return res.status(404).json({ error: 'Media slot not found' });
    await slot.update({ image_url: null, consent_verified: false });
    return res.json(slot);
  } catch (err) {
    return next(err);
  }
};

exports.createMediaSlot = async (req, res, next) => {
  try {
    const body = req.body || {};
    const slot_key = body.slot_key || `gallery_${Date.now().toString().slice(-6)}`;
    const created = await MediaSlot.create({
      slot_key,
      section: body.section || 'gallery',
      title_ar: body.title_ar || 'صورة ميدانية جديدة',
      title_en: body.title_en || 'New Field Photo',
      placeholder_hint_ar: body.placeholder_hint_ar || 'مساحة مخصصة لصورة ميدانية',
      placeholder_hint_en: body.placeholder_hint_en || 'Reserved field photo frame',
      aspect_ratio: body.aspect_ratio || '4:3',
      image_url: body.image_url || null,
      alt_ar: body.alt_ar || body.title_ar || null,
      alt_en: body.alt_en || body.title_en || null,
      consent_verified: Boolean(body.consent_verified),
      display_order: body.display_order || 99,
    });
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.deleteMediaSlot = async (req, res, next) => {
  try {
    const slot = await MediaSlot.findByPk(req.params.id);
    if (!slot) return res.status(404).json({ error: 'Media slot not found' });
    await slot.destroy();
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
};

// Programs CRUD
exports.listPrograms = async (_req, res, next) => {
  try {
    const rows = await Program.findAll({ order: [['display_order', 'ASC']] });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.createProgram = async (req, res, next) => {
  try {
    const body = req.body || {};
    const slug = body.slug || slugify(body.title_en || body.title_ar);
    const created = await Program.create({ ...body, slug });
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.updateProgram = async (req, res, next) => {
  try {
    const item = await Program.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Program not found' });
    await item.update(req.body);
    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.deleteProgram = async (req, res, next) => {
  try {
    const item = await Program.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Program not found' });
    await item.destroy();
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
};

// Initiatives CRUD
exports.listInitiatives = async (_req, res, next) => {
  try {
    const rows = await Initiative.findAll({ order: [['display_order', 'ASC']] });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.createInitiative = async (req, res, next) => {
  try {
    const body = req.body || {};
    const slug = body.slug || slugify(body.title_en || body.title_ar);
    const created = await Initiative.create({ ...body, slug });
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.updateInitiative = async (req, res, next) => {
  try {
    const item = await Initiative.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Initiative not found' });
    await item.update(req.body);
    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.deleteInitiative = async (req, res, next) => {
  try {
    const item = await Initiative.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Initiative not found' });
    await item.destroy();
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
};

// Posts CRUD
exports.listPosts = async (_req, res, next) => {
  try {
    const rows = await Post.findAll({
      order: [
        ['published_at', 'DESC'],
        ['created_at', 'DESC'],
      ],
    });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.createPost = async (req, res, next) => {
  try {
    const body = req.body || {};
    const slug = body.slug || `${slugify(body.title_en || body.title_ar)}-${Date.now().toString().slice(-4)}`;
    const created = await Post.create({
      ...body,
      slug,
      published_at: body.published_at || new Date(),
    });
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const item = await Post.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Post not found' });
    await item.update(req.body);
    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const item = await Post.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Post not found' });
    await item.destroy();
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
};

// Regional Stats
exports.listRegionalStats = async (_req, res, next) => {
  try {
    const rows = await RegionalStat.findAll({ order: [['display_order', 'ASC']] });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.updateRegionalStat = async (req, res, next) => {
  try {
    const item = await RegionalStat.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Regional stat not found' });
    await item.update(req.body);
    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

// Partners CRUD
exports.listPartners = async (_req, res, next) => {
  try {
    const rows = await Partner.findAll({ order: [['display_order', 'ASC']] });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.createPartner = async (req, res, next) => {
  try {
    const created = await Partner.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
};

exports.updatePartner = async (req, res, next) => {
  try {
    const item = await Partner.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Partner not found' });
    await item.update(req.body);
    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.deletePartner = async (req, res, next) => {
  try {
    const item = await Partner.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Partner not found' });
    await item.destroy();
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
};

// Contact Messages Inbox
exports.listMessages = async (_req, res, next) => {
  try {
    const rows = await ContactMessage.findAll({ order: [['created_at', 'DESC']] });
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.updateMessage = async (req, res, next) => {
  try {
    const item = await ContactMessage.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Message not found' });
    const { status, admin_notes } = req.body || {};
    await item.update({
      ...(status !== undefined ? { status } : {}),
      ...(admin_notes !== undefined ? { admin_notes } : {}),
    });
    return res.json(item);
  } catch (err) {
    return next(err);
  }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    const item = await ContactMessage.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: 'Message not found' });
    await item.destroy();
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
};

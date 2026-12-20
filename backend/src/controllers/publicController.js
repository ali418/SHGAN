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

exports.getSiteData = async (_req, res, next) => {
  try {
    const [settingsRows, programs, initiatives, posts, mediaSlots, regionalStats, partners] =
      await Promise.all([
        SiteSetting.findAll(),
        Program.findAll({ where: { is_published: true }, order: [['display_order', 'ASC']] }),
        Initiative.findAll({ where: { is_published: true }, order: [['display_order', 'ASC']] }),
        Post.findAll({
          where: { is_published: true },
          order: [
            ['published_at', 'DESC'],
            ['created_at', 'DESC'],
          ],
          limit: 12,
        }),
        MediaSlot.findAll({ order: [['display_order', 'ASC']] }),
        RegionalStat.findAll({ order: [['display_order', 'ASC']] }),
        Partner.findAll({ where: { is_published: true }, order: [['display_order', 'ASC']] }),
      ]);

    const settings = {};
    settingsRows.forEach((row) => {
      settings[row.key] = { ar: row.value_ar, en: row.value_en, group: row.group_name };
    });

    const mediaByKey = {};
    mediaSlots.forEach((slot) => {
      mediaByKey[slot.slot_key] = slot;
    });

    return res.json({
      settings,
      programs,
      initiatives,
      posts,
      mediaSlots,
      mediaByKey,
      regionalStats,
      partners,
    });
  } catch (err) {
    return next(err);
  }
};

exports.submitContact = async (req, res, next) => {
  try {
    const { full_name, email, phone, subject, message } = req.body || {};
    if (!full_name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Name, email, subject, and message are required' });
    }

    const created = await ContactMessage.create({
      full_name: full_name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : null,
      subject: subject.trim(),
      message: message.trim(),
      status: 'unread',
    });

    return res.status(201).json({
      id: created.id,
      message: 'Message received successfully',
    });
  } catch (err) {
    return next(err);
  }
};

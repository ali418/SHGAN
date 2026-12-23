'use strict';

module.exports = {
  async up(queryInterface) {
    const slotUpdates = [
      ['hero_main', '/media/hero-leadership-workshop.jpg'],
      ['about_story', '/media/about-grassroots-gathering.jpg'],
      ['gallery_1', '/media/program-economic-justice.jpg'],
      ['gallery_2', '/media/gallery-community-rakuba.jpg'],
      ['gallery_3', '/media/gallery-girls-young-women.jpg'],
      ['gallery_4', '/media/program-economies-of-care.jpg'],
    ];

    for (const [slotKey, imageUrl] of slotUpdates) {
      await queryInterface.sequelize.query(
        `UPDATE media_slots SET image_url = :imageUrl, updated_at = NOW() WHERE slot_key = :slotKey AND image_url IS NULL`,
        { replacements: { imageUrl, slotKey } }
      );
    }

    const programUpdates = [
      ['feminist-economic-justice', '/media/program-economic-justice.jpg'],
      ['economies-of-care', '/media/program-economies-of-care.jpg'],
      ['food-sovereignty-climate-justice', '/media/field-food-distribution.jpg'],
      ['protection-bodily-autonomy', '/media/program-protection-autonomy.jpg'],
      ['humanitarian-response-early-recovery', '/media/program-humanitarian-response.jpg'],
      ['feminist-leadership-transformative-peace', '/media/program-leadership-peace.jpg'],
    ];

    for (const [slug, imageUrl] of programUpdates) {
      await queryInterface.sequelize.query(
        `UPDATE programs SET image_url = :imageUrl, updated_at = NOW() WHERE slug = :slug AND image_url IS NULL`,
        { replacements: { imageUrl, slug } }
      );
    }

    const initiativeUpdates = [
      ['yalla-nazra', '/media/field-food-distribution.jpg'],
      ['lammah', '/media/hero-leadership-workshop.jpg'],
      ['cooperative-recovery', '/media/gallery-dignity-assistance.jpg'],
      ['economies-of-care-initiative', '/media/gallery-community-rakuba.jpg'],
    ];

    for (const [slug, imageUrl] of initiativeUpdates) {
      await queryInterface.sequelize.query(
        `UPDATE initiatives SET image_url = :imageUrl, updated_at = NOW() WHERE slug = :slug AND image_url IS NULL`,
        { replacements: { imageUrl, slug } }
      );
    }

    const postUpdates = [
      ['expanding-cooperative-recovery-khartoum-blue-nile', '/media/program-humanitarian-response.jpg'],
      ['yalla-nazra-food-sovereignty-season', '/media/gallery-community-rakuba.jpg'],
      ['lammah-participatory-solidarity-financing', '/media/gallery-dignity-assistance.jpg'],
    ];

    for (const [slug, imageUrl] of postUpdates) {
      await queryInterface.sequelize.query(
        `UPDATE posts SET image_url = :imageUrl, updated_at = NOW() WHERE slug = :slug AND image_url IS NULL`,
        { replacements: { imageUrl, slug } }
      );
    }
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(
      `UPDATE media_slots SET image_url = NULL WHERE image_url LIKE '/media/%'`
    );
    await queryInterface.sequelize.query(
      `UPDATE programs SET image_url = NULL WHERE image_url LIKE '/media/%'`
    );
    await queryInterface.sequelize.query(
      `UPDATE initiatives SET image_url = NULL WHERE image_url LIKE '/media/%'`
    );
    await queryInterface.sequelize.query(
      `UPDATE posts SET image_url = NULL WHERE image_url LIKE '/media/%'`
    );
  },
};

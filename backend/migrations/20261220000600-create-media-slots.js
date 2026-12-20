'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('media_slots', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      slot_key: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true,
      },
      section: {
        type: Sequelize.STRING(60),
        allowNull: false,
        defaultValue: 'gallery',
      },
      title_ar: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      title_en: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      placeholder_hint_ar: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      placeholder_hint_en: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      aspect_ratio: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: '16:9',
      },
      image_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      alt_ar: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      alt_en: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      consent_verified: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      safeguarding_note: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      display_order: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.fn('NOW'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('media_slots');
  },
};

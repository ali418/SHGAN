'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('initiatives', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING(120),
        allowNull: false,
        unique: true,
      },
      title_ar: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      title_en: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      subtitle_ar: {
        type: Sequelize.STRING(250),
        allowNull: true,
      },
      subtitle_en: {
        type: Sequelize.STRING(250),
        allowNull: true,
      },
      description_ar: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      description_en: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      status_badge_ar: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      status_badge_en: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      accent_color: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: '#687C50',
      },
      image_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      display_order: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      is_published: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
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
    await queryInterface.dropTable('initiatives');
  },
};

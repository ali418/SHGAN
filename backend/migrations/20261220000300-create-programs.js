'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('programs', {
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
      summary_ar: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      summary_en: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      description_ar: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      description_en: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      accent_color: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: '#164473',
      },
      icon_name: {
        type: Sequelize.STRING(50),
        allowNull: false,
        defaultValue: 'users',
      },
      image_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      image_caption_ar: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      image_caption_en: {
        type: Sequelize.STRING(255),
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
    await queryInterface.dropTable('programs');
  },
};

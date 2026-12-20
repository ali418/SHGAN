'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('posts', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      slug: {
        type: Sequelize.STRING(160),
        allowNull: false,
        unique: true,
      },
      category: {
        type: Sequelize.ENUM('news', 'story', 'report', 'announcement'),
        allowNull: false,
        defaultValue: 'news',
      },
      title_ar: {
        type: Sequelize.STRING(250),
        allowNull: false,
      },
      title_en: {
        type: Sequelize.STRING(250),
        allowNull: false,
      },
      excerpt_ar: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      excerpt_en: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      content_ar: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      content_en: {
        type: Sequelize.TEXT,
        allowNull: false,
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
      consent_verified: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      published_at: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.fn('NOW'),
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
    await queryInterface.dropTable('posts');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_posts_category";');
  },
};

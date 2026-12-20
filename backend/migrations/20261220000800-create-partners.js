'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('partners', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      name_ar: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      name_en: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      category: {
        type: Sequelize.ENUM('funding', 'implementation', 'solidarity'),
        allowNull: false,
        defaultValue: 'implementation',
      },
      logo_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      website_url: {
        type: Sequelize.STRING(300),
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
    await queryInterface.dropTable('partners');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_partners_category";');
  },
};

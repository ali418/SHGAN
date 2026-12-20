'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('regional_stats', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      region_key: {
        type: Sequelize.STRING(60),
        allowNull: false,
        unique: true,
      },
      region_ar: {
        type: Sequelize.STRING(120),
        allowNull: false,
      },
      region_en: {
        type: Sequelize.STRING(120),
        allowNull: false,
      },
      self_help_groups: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      girls_groups: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      cooperatives: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      total_structures: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      locations_ar: {
        type: Sequelize.STRING(300),
        allowNull: true,
      },
      locations_en: {
        type: Sequelize.STRING(300),
        allowNull: true,
      },
      notes_ar: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      notes_en: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      is_hq: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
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
    await queryInterface.dropTable('regional_stats');
  },
};

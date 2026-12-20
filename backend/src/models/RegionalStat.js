'use strict';

module.exports = (sequelize, DataTypes) => {
  const RegionalStat = sequelize.define(
    'RegionalStat',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      region_key: {
        type: DataTypes.STRING(60),
        allowNull: false,
        unique: true,
      },
      region_ar: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      region_en: {
        type: DataTypes.STRING(120),
        allowNull: false,
      },
      self_help_groups: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      girls_groups: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      cooperatives: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      total_structures: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      locations_ar: {
        type: DataTypes.STRING(300),
        allowNull: true,
      },
      locations_en: {
        type: DataTypes.STRING(300),
        allowNull: true,
      },
      notes_ar: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      notes_en: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      is_hq: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      display_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'regional_stats',
      underscored: true,
    }
  );

  return RegionalStat;
};

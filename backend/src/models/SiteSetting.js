'use strict';

module.exports = (sequelize, DataTypes) => {
  const SiteSetting = sequelize.define(
    'SiteSetting',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      key: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
      group_name: {
        type: DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'general',
      },
      value_ar: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      value_en: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: 'site_settings',
      underscored: true,
    }
  );

  return SiteSetting;
};

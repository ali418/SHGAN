'use strict';

module.exports = (sequelize, DataTypes) => {
  const Partner = sequelize.define(
    'Partner',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name_ar: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      name_en: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      category: {
        type: DataTypes.ENUM('funding', 'implementation', 'solidarity'),
        allowNull: false,
        defaultValue: 'implementation',
      },
      logo_url: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      website_url: {
        type: DataTypes.STRING(300),
        allowNull: true,
      },
      display_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      is_published: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      tableName: 'partners',
      underscored: true,
    }
  );

  return Partner;
};

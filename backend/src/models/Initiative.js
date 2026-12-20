'use strict';

module.exports = (sequelize, DataTypes) => {
  const Initiative = sequelize.define(
    'Initiative',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      slug: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true,
      },
      title_ar: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      title_en: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      subtitle_ar: {
        type: DataTypes.STRING(250),
        allowNull: true,
      },
      subtitle_en: {
        type: DataTypes.STRING(250),
        allowNull: true,
      },
      description_ar: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      description_en: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      status_badge_ar: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      status_badge_en: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      accent_color: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: '#687C50',
      },
      image_url: {
        type: DataTypes.STRING(500),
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
      tableName: 'initiatives',
      underscored: true,
    }
  );

  return Initiative;
};

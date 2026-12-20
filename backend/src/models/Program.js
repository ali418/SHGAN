'use strict';

module.exports = (sequelize, DataTypes) => {
  const Program = sequelize.define(
    'Program',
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
      summary_ar: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      summary_en: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      description_ar: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      description_en: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      accent_color: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: '#164473',
      },
      icon_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: 'users',
      },
      image_url: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      image_caption_ar: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      image_caption_en: {
        type: DataTypes.STRING(255),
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
      tableName: 'programs',
      underscored: true,
    }
  );

  return Program;
};

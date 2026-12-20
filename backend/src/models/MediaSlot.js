'use strict';

module.exports = (sequelize, DataTypes) => {
  const MediaSlot = sequelize.define(
    'MediaSlot',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      slot_key: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
      },
      section: {
        type: DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'gallery',
      },
      title_ar: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      title_en: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      placeholder_hint_ar: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      placeholder_hint_en: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      aspect_ratio: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: '16:9',
      },
      image_url: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      alt_ar: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      alt_en: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      consent_verified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      safeguarding_note: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      display_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
    },
    {
      tableName: 'media_slots',
      underscored: true,
    }
  );

  return MediaSlot;
};

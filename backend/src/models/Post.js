'use strict';

module.exports = (sequelize, DataTypes) => {
  const Post = sequelize.define(
    'Post',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      slug: {
        type: DataTypes.STRING(160),
        allowNull: false,
        unique: true,
      },
      category: {
        type: DataTypes.ENUM('news', 'story', 'report', 'announcement'),
        allowNull: false,
        defaultValue: 'news',
      },
      title_ar: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      title_en: {
        type: DataTypes.STRING(250),
        allowNull: false,
      },
      excerpt_ar: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      excerpt_en: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      content_ar: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      content_en: {
        type: DataTypes.TEXT,
        allowNull: false,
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
      consent_verified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      published_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      is_published: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      tableName: 'posts',
      underscored: true,
    }
  );

  return Post;
};

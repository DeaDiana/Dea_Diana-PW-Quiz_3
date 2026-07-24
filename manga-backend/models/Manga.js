const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Manga = sequelize.define(
  "Manga",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    genre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    views: {
      type: DataTypes.STRING,
      defaultValue: "0 views",
    },
    latest_chapter: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    img: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    update_badge: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    country_flag: {
      type: DataTypes.STRING,
      defaultValue: "🇯🇵",
    },
    is_featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "mangas",
    timestamps: true,
  },
);

module.exports = Manga;

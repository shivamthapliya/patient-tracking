// models/VisitImage.js
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('VisitImage', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    visitId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'visits', // Matches tableName
        key: 'visit_id',
      },
      onDelete: 'CASCADE', // When visit is deleted, images also go
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    }
  }, {
    tableName: 'visit_images',
    timestamps: true,
  });
};

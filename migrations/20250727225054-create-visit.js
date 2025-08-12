'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('visits', {
      visit_id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      patient_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'patients',      // Must match the tableName in your Patient model
          key: 'id'
        },
        onDelete: 'CASCADE'        // Ensures visits are deleted if patient is deleted
      },
      date: {
        type: Sequelize.DATEONLY
      },
      symptoms: {
        type: Sequelize.TEXT
      },
      diagnosis: {
        type: Sequelize.TEXT
      },
      prescription: {
        type: Sequelize.TEXT
      },
      added_by: {
        type: Sequelize.STRING
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('visits');
  }
};

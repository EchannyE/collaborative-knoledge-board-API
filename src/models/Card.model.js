import { DataTypes } from 'sequelize';

export default (sequelize) => {
  return sequelize.define('Card', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      defaultValue: null,
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      defaultValue: 'medium',
    },
    label: {
      type: DataTypes.STRING,
      defaultValue: null,
    },
    dueDate: {
      type: DataTypes.DATE,
      defaultValue: null,
    },
    columnId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    assignedTo: {
      type: DataTypes.UUID,
      defaultValue: null,
    },
  });
};
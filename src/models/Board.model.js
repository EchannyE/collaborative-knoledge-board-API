import { DataTypes } from 'sequelize';

export default (sequelize) => {
  return sequelize.define('Board', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      defaultValue: null,
    },
    background: {
      type: DataTypes.STRING,
      defaultValue: '#0079BF',
    },
    ownerId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  });
};
import { DataTypes } from 'sequelize';

export default (sequelize) => {
  return sequelize.define('Column', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    position: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    boardId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  });
};
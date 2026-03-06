import { Sequelize } from 'sequelize';
import defineUser from './User.model.js';
import defineBoard from './Board.model.js';
import defineColumn from './Column.model.js';
import defineCard from './Card.model.js';
import dotenv from 'dotenv';
dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false,
  }
);

export const User = defineUser(sequelize);
export const Board = defineBoard(sequelize);
export const Column = defineColumn(sequelize);
export const Card = defineCard(sequelize);
User.hasMany(Board, { foreignKey: 'ownerId', onDelete: 'CASCADE' });
Board.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

Board.hasMany(Column, { foreignKey: 'boardId', onDelete: 'CASCADE' });
Column.belongsTo(Board, { foreignKey: 'boardId' });

Column.hasMany(Card, { foreignKey: 'columnId', onDelete: 'CASCADE' });
Card.belongsTo(Column, { foreignKey: 'columnId' });
Card.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignee' });

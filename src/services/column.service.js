import { Column, Board } from '../models/index.js';

const verifyBoardAccess = async (boardId, userId) => {
  const board = await Board.findByPk(boardId);
  if (!board) {
    const error = new Error('Board not found');
    error.statusCode = 404;
    throw error;
  }
  const isMember = await BoardMember.findOne({ where: { boardId, userId } });
  if (board.ownerId !== userId && !isMember) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }
  return board;
};

export const create = async (boardId, userId, { title }) => {
  await verifyBoardAccess(boardId, userId);
  const count = await Column.count({ where: { boardId } });
  return await Column.create({ title, boardId, position: count });
};

export const update = async (columnId, userId, { title }) => {
  const column = await Column.findByPk(columnId, { include: [Board] });
  if (!column) {
    const error = new Error('Column not found');
    error.statusCode = 404;
    throw error;
  }
  await verifyBoardAccess(column.boardId, userId);
  return await column.update({ title });
};

export const reorder = async (boardId, userId, orderedIds) => {
  await verifyBoardAccess(boardId, userId);
  const updates = orderedIds.map((id, index) =>
    Column.update({ position: index }, { where: { id, boardId } })
  );
  await Promise.all(updates);
};

export const remove = async (columnId, userId) => {
  const column = await Column.findByPk(columnId);
  if (!column) {
    const error = new Error('Column not found');
    error.statusCode = 404;
    throw error;
  }
  await verifyBoardAccess(column.boardId, userId);
  await column.destroy();
};
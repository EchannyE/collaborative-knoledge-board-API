import { Card, Column, Board, User } from '../models/index.js';

const verifyColumnAccess = async (columnId, userId) => {
  const column = await Column.findByPk(columnId, { include: [Board] });
  if (!column) {
    const error = new Error('Column not found');
    error.statusCode = 404;
    throw error;
  }
  
};

export const create = async (columnId, userId, { title, description, priority, dueDate, label }) => {
  await verifyColumnAccess(columnId, userId);
  const count = await Card.count({ where: { columnId } });
  return await Card.create({ title, description, priority, dueDate, label, columnId, position: count });
};

export const getOne = async (cardId, userId) => {
  const card = await Card.findByPk(cardId, {
    include: [
      { model: User, as: 'assignee', attributes: ['id', 'name', 'email'] },
      { model: Comment, include: [{ model: User, as: 'author', attributes: ['id', 'name'] }] },
    ],
  });
  if (!card) {
    const error = new Error('Card not found');
    error.statusCode = 404;
    throw error;
  }
  await verifyColumnAccess(card.columnId, userId);
  return card;
};

export const update = async (cardId, userId, data) => {
  const card = await Card.findByPk(cardId);
  if (!card) {
    const error = new Error('Card not found');
    error.statusCode = 404;
    throw error;
  }
  await verifyColumnAccess(card.columnId, userId);
  return await card.update(data);
};


export const remove = async (cardId, userId) => {
  const card = await Card.findByPk(cardId);
  if (!card) {
    const error = new Error('Card not found');
    error.statusCode = 404;
    throw error;
  }
  await verifyColumnAccess(card.columnId, userId);
  await card.destroy();
};

export const deleteComment = async (commentId, userId) => {
  const comment = await Comment.findByPk(commentId);
  if (!comment) {
    const error = new Error('Comment not found');
    error.statusCode = 404;
    throw error;
  }
  if (comment.userId !== userId) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }
  await comment.destroy();
};
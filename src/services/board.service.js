import { Board, Column, Card, User } from '../models/index.js';

export const getAll = async (userId) => {
  return await Board.findAll({
    where: { ownerId: userId },
    include: [{ model: User, as: 'owner', attributes: ['id', 'name', 'email'] }],
  });
};

export const getOne = async (boardId, userId) => {
  const board = await Board.findByPk(boardId, {
    include: [
      {
        model: Column,
        include: [{ model: Card, include: [{ model: User, as: 'assignee', attributes: ['id', 'name'] }] }],
      },
      { model: User, as: 'members', attributes: ['id', 'name', 'email'], through: { attributes: ['role'] } },
    ],
  });

  if (!board) {
    const error = new Error('Board not found');
    error.statusCode = 404;
    throw error;
  }

  const isMember = await addMember.findOne({ where: { boardId, userId } });
  if (board.ownerId !== userId && !isMember) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }

  return board;
};

export const create = async (userId, { title, description, background }) => {
  return await Board.create({ title, description, background, ownerId: userId });
};

export const update = async (boardId, userId, data) => {
  const board = await Board.findByPk(boardId);
  if (!board) {
    const error = new Error('Board not found');
    error.statusCode = 404;
    throw error;
  }
  if (board.ownerId !== userId) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }
  return await board.update(data);
};

export const remove = async (boardId, userId) => {
  const board = await Board.findByPk(boardId);
  if (!board) {
    const error = new Error('Board not found');
    error.statusCode = 404;
    throw error;
  }
  if (board.ownerId !== userId) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }
  await board.destroy();
};

export const addMember = async (boardId, userId, memberEmail) => {
  const board = await Board.findByPk(boardId);
  if (!board || board.ownerId !== userId) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }
  const member = await User.findOne({ where: { email: memberEmail } });
  if (!member) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }
  await BoardMember.findOrCreate({ where: { boardId, userId: member.id } });
  return { message: 'Member added successfully' };
};

export const removeMember = async (boardId, userId, memberId) => {
  const board = await Board.findByPk(boardId);
  if (!board || board.ownerId !== userId) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }
  await BoardMember.destroy({ where: { boardId, userId: memberId } });
  return { message: 'Member removed successfully' };
};
import * as boardService from '../services/board.service.js';

export const getAll = async (req, res, next) => {
  try {
    const boards = await boardService.getAll(req.user.id);
    res.json(boards);
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const board = await boardService.getOne(req.params.id, req.user.id);
    res.json(board);
  } catch (error) {
    next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const board = await boardService.create(req.user.id, req.body);
    res.status(201).json(board);
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const board = await boardService.update(req.params.id, req.user.id, req.body);
    res.json(board);
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await boardService.remove(req.params.id, req.user.id);
    res.json({ message: 'Board deleted successfully' });
  } catch (error) {
    next(error);
  }
};


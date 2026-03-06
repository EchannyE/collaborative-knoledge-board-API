import * as columnService from '../services/column.service.js';

export const create = async (req, res, next) => {
  try {
    const column = await columnService.create(req.params.boardId, req.user.id, req.body);
    res.status(201).json(column);
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const column = await columnService.update(req.params.id, req.user.id, req.body);
    res.json(column);
  } catch (error) {
    next(error);
  }
};


export const remove = async (req, res, next) => {
  try {
    await columnService.remove(req.params.id, req.user.id);
    res.json({ message: 'Column deleted' });
  } catch (error) {
    next(error);
  }
};
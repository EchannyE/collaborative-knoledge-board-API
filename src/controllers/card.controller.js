import * as cardService from '../services/card.service.js';

export const create = async (req, res, next) => {
  try {
    const card = await cardService.create(req.params.columnId, req.user.id, req.body);
    res.status(201).json(card);
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const card = await cardService.getOne(req.params.id, req.user.id);
    res.json(card);
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const card = await cardService.update(req.params.id, req.user.id, req.body);
    res.json(card);
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await cardService.remove(req.params.id, req.user.id);
    res.json({ message: 'Card deleted' });
  } catch (error) {
    next(error);
  }
};

export const assignCard = async (req, res, next) => {
  try {
    const card = await cardService.assignCard(req.params.id, req.user.id, req.body.assignedTo);
    res.json(card);
  } catch (error) {
    next(error);
  }
};

export const setDueDate = async (req, res, next) => {
  try {
    const card = await cardService.setDueDate(req.params.id, req.user.id, req.body.dueDate);
    res.json(card);
  } catch (error) {
    next(error);
  }
};
import { body, param, validationResult } from 'express-validator';

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const registerRules = [
  body('name').trim().escape().notEmpty().isLength({ max: 100 }),
  body('email').trim().normalizeEmail().isEmail(),
  body('password').isLength({ min: 8, max: 64 }),
  validate,
];

export const loginRules = [
  body('email').trim().normalizeEmail().isEmail(),
  body('password').notEmpty(),
  validate,
];

export const boardRules = [
  body('title').trim().escape().notEmpty().isLength({ max: 100 }),
  body('description').optional().trim().escape().isLength({ max: 500 }),
  validate,
];

export const columnRules = [
  body('title').trim().escape().notEmpty().isLength({ max: 100 }),
  validate,
];

export const cardRules = [
  body('title').trim().escape().notEmpty().isLength({ max: 200 }),
  body('description').optional().trim().escape().isLength({ max: 2000 }),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  body('dueDate').optional().isISO8601(),
  validate,
];

export const commentRules = [
  body('content').trim().escape().notEmpty().isLength({ max: 1000 }),
  validate,
];

export const changePasswordRules = [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 8, max: 64 }),
  validate,
];

export const uuidParam = (paramName) => [
  param(paramName).isUUID(),
  validate,
];
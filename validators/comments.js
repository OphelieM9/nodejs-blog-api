import {body} from 'express-validator';

export const validateCommentData = [
    body('title')
        .isString()
        .trim()
        .isLength({ min: 3 })
        .withMessage('Title must be at least 3 characters long'),
    body('content')
        .isString()
        .trim()
        .isLength({ min: 3 })
        .withMessage('Comment must be at least 3 characters long')
];
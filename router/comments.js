import {Router} from "express";
import { getComments, createComment, updateComment, deleteComment } from "../controllers/comments.js";
import { validateCommentData } from "../validators/comments.js";
import { authenticateToken as authUser } from "../middlewares/auth.js";
import { validationResult } from "express-validator";
import { error400, error401, error403, error404, error500, errorHandler } from "../middlewares/errorHandler.js";

export const commentsRouter = Router();

commentsRouter.get('/:articleId', (req, res) => {
    const articleId = req.params.articleId;
    const comments = getComments(articleId);
    res.json(comments);
});

commentsRouter.post('/createComment/:articleId', authUser, validateCommentData, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid comment data');
    }
    const { title, content } = req.body;
    const articleId = req.params.articleId;
    const userId = req.user.id;
    const newComment = createComment(title, content, articleId, userId);
    res.json(newComment);
});

commentsRouter.put('/updateComment/:id', authUser, validateCommentData, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid comment data');
    }
    let id = req.params.id;
    const { title, content } = req.body;
    const userId = req.user.id;
    const updatedComment = updateComment(id, title, content, userId);
    res.json(updatedComment);
});

commentsRouter.delete('/deleteComment/:id', authUser, (req, res) => {
    const id = req.params.id;
    const userId = req.user.id;
    const deletedComment = deleteComment(id, userId);
    res.json(deletedComment);
});

export default commentsRouter;
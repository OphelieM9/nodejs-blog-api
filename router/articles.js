import {Router} from "express";
import {getUserArticles, getArticles, createArticle, updateArticle, deleteArticle} from "../controllers/articles.js";
import {validateArticleData} from "../validators/articles.js";
import {authenticateToken as authUser} from "../middlewares/auth.js";
import {validationResult} from "express-validator";
import {errorHandler} from "../middlewares/errorHandler.js";
import { error400, error401, error403, error404, error500 } from "../middlewares/errorHandler.js";

export const articlesRouter = Router();

articlesRouter.get('/', (req, res) => {
    const articles = getArticles();
    res.json(articles);
});

articlesRouter.get('/my-articles', authUser, (req, res) => {
    const userId = req.user.id;
    const articles = getUserArticles(userId);
    res.json(articles);
});

articlesRouter.post('/createArticle', authUser, validateArticleData, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid article data');
    }
    const { title, content } = req.body;
    const userId = req.user.id;
    const newArticle = createArticle(title, content, userId);
    res.json(newArticle);
});

articlesRouter.put('/updateArticle/:id', authUser, validateArticleData, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid article data');
    }
    const id = req.params.id;
    const { title, content } = req.body;
    const userId = req.user.id;
    const updatedArticle = updateArticle(id, title, content, userId);
    res.json(updatedArticle);
});

articlesRouter.delete('/deleteArticle/:id', authUser, (req, res) => {
    const id = req.params.id;
    const userId = req.user.id;
    const deletedArticle = deleteArticle(id, userId);
    res.json(deletedArticle);
});

export default articlesRouter;
import dotenv from "dotenv";
dotenv.config();
import {articlesRouter} from './router/articles.js';
import {usersRouter} from './router/users.js';
import {picturesRouter} from './router/pictures.js';
import {commentsRouter} from './router/comments.js';
import {security} from './config/security.js';

import express from 'express';
const app = express();
const PORT = Number(process.env.PORT) || 3000;

security(app);

const bodyParser = express.json();
app.use(bodyParser);

app.use('/users', usersRouter);
app.use('/articles', articlesRouter);
app.use('/pictures', picturesRouter);
app.use('/comments', commentsRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
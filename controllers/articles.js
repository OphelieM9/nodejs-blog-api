import {readFileSync, writeFileSync} from 'fs';
import { v4 as uuid } from 'uuid';

const articles = [];

const loadArticles = () => {
    articles.length = 0;
    try {
        const data = readFileSync('./data/articles.json', 'utf-8');
        articles.push(...JSON.parse(data));
    } catch (error) {
        console.error('Error reading articles file:', error);
    }
};

export const getArticles = () => {
    loadArticles();
    return articles;
};

export const getUserArticles = (userId) => {
    loadArticles();
    return articles.filter(article => article.userId === userId);
};

export const createArticle = (title, content, userId) => {
    loadArticles();
    const newArticle = { 
        id: uuid(), 
        title: title, 
        content: content, 
        userId: userId
    };
    articles.push(newArticle);
    writeFileSync('./data/articles.json', JSON.stringify(articles));
    return newArticle;
};

export const updateArticle = (id, title, content, userId) => {
    loadArticles();
    const articleIndex = articles.findIndex((article) => article.id === id);
    if (articleIndex === -1) {
        return { message: 'Article not found' };
    }
    if (userId && articles[articleIndex].userId !== userId) {
        return { message: 'Unauthorized' };
    }
    articles[articleIndex] = { ...articles[articleIndex], title, content };
    writeFileSync('./data/articles.json', JSON.stringify(articles));
    return { message: 'Article updated successfully', article: articles[articleIndex] };
};

export const deleteArticle = (id, userId) => {
    loadArticles();
    const articleIndex = articles.findIndex((article) => article.id === id);
    if (articleIndex === -1) {
        return { message: 'Article not found' };
    }
    if (userId && articles[articleIndex].userId !== userId) {
        return { message: 'Unauthorized' };
    }
    const deletedArticle = articles.splice(articleIndex, 1)[0];
    writeFileSync('./data/articles.json', JSON.stringify(articles));
    return { message: 'Article deleted successfully', article: deletedArticle };
};
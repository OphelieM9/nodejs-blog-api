import { readFileSync, writeFileSync } from "fs";
import { v4 as uuid } from "uuid";

const comments = [];

const loadComments = () => {
    comments.length = 0;
    try {
        const data = readFileSync("./data/comments.json", "utf-8");
        comments.push(...JSON.parse(data));
    } catch (error) {
        console.error("Error reading comments file:", error);
    }
};

export const getComments = (articleId) => {
    loadComments();
    return comments.filter((comment) => comment.articleId === articleId);
}

export const createComment = (title, content, articleId, userId) => {
    loadComments();
    const newComment = {
        id: uuid(),
        title: title,
        content: content,
        articleId: articleId,
        userId: userId
    };
    comments.push(newComment);
    writeFileSync("./data/comments.json", JSON.stringify(comments));
    return newComment;
};

export const updateComment = (id, title, content, userId) => {
    loadComments();
    const commentIndex = comments.findIndex((comment) => comment.id === id);
    if (commentIndex === -1) {
        return { message: "Comment not found" };
    }
    if (userId && comments[commentIndex].userId !== userId) {
        return { message: "Unauthorized" };
    }
    comments[commentIndex] = { ...comments[commentIndex], title, content };
    writeFileSync("./data/comments.json", JSON.stringify(comments));
    return { message: "Comment updated successfully", comment: comments[commentIndex] };
};

export const deleteComment = (id, userId) => {
    loadComments();
    const commentIndex = comments.findIndex((comment) => comment.id === id);
    if (commentIndex === -1) {
        return { message: "Comment not found" };
    }
    if (userId && comments[commentIndex].userId !== userId) {
        return { message: "Unauthorized" };
    }
    const deletedComment = comments.splice(commentIndex, 1)[0];
    writeFileSync("./data/comments.json", JSON.stringify(comments));
    return { message: "Comment deleted successfully", comment: deletedComment };
};
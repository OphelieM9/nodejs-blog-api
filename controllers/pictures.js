import { readFileSync, writeFileSync } from "fs";

const users = [];

const loadUsers = () => {
    users.length = 0;
    try {
        const data = readFileSync("./data/users.json", "utf-8");
        users.push(...JSON.parse(data));
    } catch (error) {
        console.error("Error reading users file:", error);
    }
};

export const addPictureToUser = (userId, filename) => {
    loadUsers();
    const userIndex = users.findIndex((u) => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex].profilePicture = filename;
        writeFileSync("./data/users.json", JSON.stringify(users));
        return { message: "Picture added to user successfully" }; // Vous pouvez choisir de retourner un message
    } else {
        return { message: "User not found" }; // Vous pouvez choisir de retourner null ou retourner un message d'erreur
    }
};
    
          
export const deletePictureFromUser = (userId, filename) => {
    loadUsers();
    const userIndex = users.findIndex((u) => u.id === userId);
    if (userIndex !== -1) {
        users[userIndex].profilePicture = null;
        writeFileSync("./data/users.json", JSON.stringify(users));
        return { message: "Picture deleted from user successfully" }; // Vous pouvez choisir de retourner un message
    } else {
        return { message: "User not found" }; // Vous pouvez choisir de retourner null ou retourner un message d'erreur
    }
};
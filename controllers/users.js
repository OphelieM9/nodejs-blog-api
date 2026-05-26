import { readFileSync, writeFileSync } from "fs";
import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";
import jwt from "jsonwebtoken";

const Users = [];

const loadUsers = () => {
    Users.length = 0; // Clear the array before loading users from the JSON file
    try {
        const data = readFileSync("./data/users.json", "utf8");
        Users.push(...JSON.parse(data));
    } catch (error) {
        console.error("Error reading users file:", error);
    }
};

export const registerUser = async (email, password) => {
    loadUsers();
    const existingUser = Users.find((u) => u.email === email);
    if (existingUser) {
        return { message: "User already exists" };
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        id: uuid(),
        email: email,
        password: hashedPassword
    };
    Users.push(newUser);
    writeFileSync("./data/users.json", JSON.stringify(Users));
    return { message: "User registered successfully" };
};

export const loginUser = async (email, password) => {
    loadUsers();
    const user = Users.find((u) => u.email === email);
    if (user) {
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
            return { message: "User logged in successfully", token };
        }
    }
    return { message: "Invalid email or password" };

};

export const updateUser = async (id, email, password) => {
    loadUsers();
    const userIndex = Users.findIndex((u) => u.id === id);
    if (userIndex !== -1) {
        Users[userIndex].email = email;
        Users[userIndex].password = await bcrypt.hash(password, 10);
        writeFileSync("./data/users.json", JSON.stringify(Users));
        return { message: "User updated successfully" };
    } else {
        return { message: "User not found" };
    }
};

export const deleteUser = async (id) => {
    loadUsers();
    const userIndex = Users.findIndex((u) => u.id === id);
    if (userIndex !== -1) {
        Users.splice(userIndex, 1);
        writeFileSync("./data/users.json", JSON.stringify(Users));
        return { message: "User deleted successfully" };
    } else {
        return { message: "User not found" };
    }
};
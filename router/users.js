import {Router} from "express";
import { registerUser, loginUser, updateUser, deleteUser} from "../controllers/users.js";
import { validateUserData } from "../validators/users.js";
import { validationResult } from "express-validator";
import { error400, error401, error403, error404, error500, errorHandler } from "../middlewares/errorHandler.js";
import {authenticateToken as auth} from "../middlewares/auth.js";

export const usersRouter = Router();

usersRouter.post('/register', validateUserData, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid user data');
    }
    const { email, password } = req.body;
    const result = registerUser(email, password);
    res.status(201).json({ message: 'User registered successfully', result: result .result});
});

usersRouter.post('/login', validateUserData, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid user data');
    }

    const { email, password } = req.body;
    const result = await loginUser(email, password);

    if (!result.token) {
        return res.status(401).json({
            message: result.message
        });
    }

    return res.status(200).json({
        message: result.message,
        token: result.token
    });
});

usersRouter.put('/updateUser/:id', auth, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid user data');
    }
    const { id } = req.params;
    const { email, password } = req.body;
    const result = updateUser(id, email, password);
    res.status(200).json({ message: 'User updated successfully', result: result.result });
});

usersRouter.delete('/deleteUser/:id', auth, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        throw new error400('Invalid user data');
    }
    const { id } = req.params;
    const result = deleteUser(id);
    res.status(200).json({ message: 'User deleted successfully', result: result.result });
});

export default usersRouter;
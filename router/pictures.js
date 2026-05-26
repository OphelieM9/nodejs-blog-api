import {Router} from "express";
import upload from "../middlewares/multer.js";
import { addPictureToUser, deletePictureFromUser } from "../controllers/pictures.js";
import { authenticateToken as authUser } from "../middlewares/auth.js";
import { error400, error401, error403, error404, error500, errorHandler } from "../middlewares/errorHandler.js";

export const picturesRouter = Router();

picturesRouter.post('/addPicture/:userId', authUser, upload.single('file'), async (req, res) => {
    if (!req.file) {
        throw new error400('No file uploaded');
    }
    const picture = await addPictureToUser(req.params.userId, req.file.filename);
    res.json(picture);
});

picturesRouter.delete('/deletePicture/:userId', authUser, async (req, res) => {
    const picture = await deletePictureFromUser(req.params.userId);
    res.json(picture);
});

export default picturesRouter;
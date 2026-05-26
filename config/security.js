import helmet from 'helmet';
import morgan from 'morgan';
import {rateLimit} from 'express-rate-limit';
import cors from 'cors';

export const security = (app) => {
    // Sécuriser les en-têtes HTTP avec Helmet
    app.use(helmet());

    // Utilisation de morgan pour logger les requêtes HTTP
    app.use(morgan('combined'));

    // Limiter les requêtes pour éviter les attaques par force brute
    app.use(rateLimit({
        windowMs: Number(process.env.RATE_LIMIT_WINDOW), // 15 minutes
        max: Number(process.env.RATE_LIMIT_MAX), // Limite de 100 requêtes par IP
        message: 'Too many requests from this IP, please try again later.'
    }));

    // Activer CORS pour permettre les requêtes depuis d'autres domaines
    app.use(cors());
};
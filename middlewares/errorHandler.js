export class error400 extends Error {
    constructor(message, status) {
        super(message);
        this.status = 400;
    }
}

export class error401 extends Error {
    constructor(message) {
        super(message);
        this.status = 401;
    }
}

export class error403 extends Error {
    constructor(message) {
        super(message);
        this.status = 403;
    }    
}   

export class error404 extends Error {
    constructor(message) {
        super(message);
        this.status = 404;
    }    
}

export class error500 extends Error {
    constructor(message) {
        super(message);
        this.status = 500;
    }
}

export const errorHandler = (err, req, res, next) => {
    console.error(err);
    if (err.status) {
        res.status(err.status).json({ error: err.message });
    } else {
        next();
    }
};


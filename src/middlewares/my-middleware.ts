import { Request, Response, NextFunction } from 'express';

export default function myMiddleware(request: Request, response: Response, next: NextFunction) {
    console.log("Request received:", request.method, request.url);

    request.user_id = "1";

    return next();
}

import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function auth(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization!;
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        (req as any).userId = decoded.sub as string;
        next();
    } catch (error) {
        console.log(error);
        res.status(403).send("");
    }
}
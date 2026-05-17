import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt";

export interface AuthenticatedRequest extends Request {
	user?: {
		userId: string;
		email: string;
	};
}

export function authMiddleware(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	const token = req.cookies.accessToken;

	if (!token) {
		return res.status(401).json({ message: "Unauthorized: No token provided" });
	}

	try {
		const payload = verifyAccessToken(token);
		(req as AuthenticatedRequest).user = {
			userId: payload.userId,
			email: payload.email,
		};
		next();
	} catch (error) {
		return res.status(401).json({ message: "Token expired or invalid" });
	}
}

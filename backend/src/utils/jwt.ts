import jwt from "jsonwebtoken";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;

if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
	throw new Error(
		"ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET must be defined in environment variables",
	);
}

export interface AccessTokenPayload {
	userId: string;
	email: string;
}

export interface RefreshTokenPayload {
	tokenId: string;
	userId: string;
	email: string;
}

export function signAccessToken(payload: AccessTokenPayload) {
	return jwt.sign(payload, ACCESS_TOKEN_SECRET as string, { expiresIn: "15m" });
}

export function signRefreshToken(payload: RefreshTokenPayload) {
	return jwt.sign(payload, REFRESH_TOKEN_SECRET as string, { expiresIn: "7d" });
}

export function verifyAccessToken(token: string) {
	return jwt.verify(token, ACCESS_TOKEN_SECRET as string) as AccessTokenPayload;
}

export function verifyRefreshToken(token: string) {
	return jwt.verify(
		token,
		REFRESH_TOKEN_SECRET as string,
	) as RefreshTokenPayload;
}

import { Response } from "express";

const REFRESH_COOKIE = "refreshToken";
const ACCESS_COOKIE = "accessToken";

const MAX_AGE_REFRESH = 7 * 24 * 60 * 60 * 1000;
const MAX_AGE_ACCESS = 15 * 60 * 1000;

export function setRefreshTokenCookie(res: Response, token: string) {
	res.cookie(REFRESH_COOKIE, token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: MAX_AGE_REFRESH,
		path: "/",
	});
}

export function setAccessTokenCookie(res: Response, token: string) {
	res.cookie(ACCESS_COOKIE, token, {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax",
		maxAge: MAX_AGE_ACCESS,
		path: "/",
	});
}

export function clearAuthCookies(res: Response) {
	const options = {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax" as const,
		path: "/",
	};
	res.clearCookie(REFRESH_COOKIE, options);
	res.clearCookie(ACCESS_COOKIE, options);
}

import { Router } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { prisma } from "../prismaClient";
import {
	signAccessToken,
	signRefreshToken,
	verifyRefreshToken,
} from "../utils/jwt";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth";
import {
	setRefreshTokenCookie,
	setAccessTokenCookie,
	clearAuthCookies,
} from "../utils/cookies";

const router = Router();

router.post("/register", async (req, res) => {
	const { fullName, email, password } = req.body;
	if (!fullName || !email || !password)
		return res.status(400).json({ message: "Missing fields" });

	try {
		const userId = crypto.randomUUID();
		const hashedPassword = await bcrypt.hash(password, 10);

		await prisma.$executeRaw`
            INSERT INTO "User" (id, "fullName", email, password)
            VALUES (${userId}, ${fullName}, ${email}, ${hashedPassword})
        `;

		const accessToken = signAccessToken({ userId, email });
		const tokenId = crypto.randomUUID();
		const refreshToken = signRefreshToken({
			tokenId,
			userId,
			email,
		});

		await prisma.$executeRaw`
            INSERT INTO "RefreshToken" (id, "userId", "expiresAt")
            VALUES (${tokenId}, ${userId}, ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)})
        `;

		setRefreshTokenCookie(res, refreshToken);
		setAccessTokenCookie(res, accessToken);

		return res.status(201).json({
			user: { id: userId, fullName, email },
		});
	} catch (e) {
		return res
			.status(409)
			.json({ message: "Email already exists or Database error" });
	}
});

router.post("/login", async (req, res) => {
	const { email, password } = req.body;

	const users: any[] = await prisma.$queryRaw`
        SELECT * FROM "User" WHERE email = ${email} LIMIT 1
    `;
	const user = users[0];

	if (!user || !(await bcrypt.compare(password, user.password))) {
		return res.status(401).json({ message: "Invalid credentials" });
	}

	// Это не оптимизировано (лучше делать по расписанию или при логауте),
	// но реализовано здесь ради выполнения требования DELETE в УП.11
	await prisma.$executeRaw`
        DELETE FROM "RefreshToken" WHERE "userId" = ${user.id}
    `;

	const accessToken = signAccessToken({ userId: user.id, email: user.email });
	const tokenId = crypto.randomUUID();
	const refreshToken = signRefreshToken({
		tokenId,
		userId: user.id,
		email: user.email,
	});

	await prisma.$executeRaw`
        INSERT INTO "RefreshToken" (id, "userId", "expiresAt")
        VALUES (${tokenId}, ${user.id}, ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)})
    `;

	setRefreshTokenCookie(res, refreshToken);
	setAccessTokenCookie(res, accessToken);

	return res.json({
		user: { id: user.id, fullName: user.fullName, email: user.email },
	});
});

router.post("/refresh", async (req, res) => {
	const oldRefreshToken = req.cookies.refreshToken;
	if (!oldRefreshToken)
		return res.status(401).json({ message: "No refresh token" });

	try {
		const payload = verifyRefreshToken(oldRefreshToken);

		const tokens: any[] = await prisma.$queryRaw`
            SELECT * FROM "RefreshToken" WHERE id = ${payload.tokenId} LIMIT 1
        `;
		const tokenRecord = tokens[0];

		if (
			!tokenRecord ||
			tokenRecord.revoked ||
			new Date(tokenRecord.expiresAt) < new Date()
		) {
			return res.status(401).json({ message: "Invalid refresh token" });
		}

		const accessToken = signAccessToken({
			userId: payload.userId,
			email: payload.email,
		});

		setAccessTokenCookie(res, accessToken);
		return res.json({ success: true });
	} catch (e) {
		return res.status(401).json({ message: "Auth failed" });
	}
});

router.post("/logout", (req, res) => {
	clearAuthCookies(res);
	res.json({ message: "Logged out" });
});

router.get("/me", authMiddleware, async (req, res) => {
	const authReq = req as AuthenticatedRequest;

	const result: any[] = await prisma.$queryRaw`
        SELECT 
            u.id, 
            u."fullName", 
            u.email, 
            COUNT(w.id) as "totalWorkouts"
        FROM "User" u
        LEFT JOIN "Workout" w ON u.id = w."userId"
        WHERE u.id = ${authReq.user?.userId}
        GROUP BY u.id
    `;

	const user = result[0];
	if (!user) return res.status(404).json({ message: "User not found" });

	res.json({
		user: {
			...user,
			totalWorkouts: Number(user.totalWorkouts),
		},
	});
});

export default router;

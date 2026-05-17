"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const crypto_1 = __importDefault(require("crypto"));
const prismaClient_1 = require("../prismaClient");
const jwt_1 = require("../utils/jwt");
const auth_1 = require("../middleware/auth");
const cookies_1 = require("../utils/cookies");
const router = (0, express_1.Router)();
function createRefreshToken(userId, email) {
    const tokenId = crypto_1.default.randomUUID();
    const refreshToken = (0, jwt_1.signRefreshToken)({ tokenId, userId, email });
    return { tokenId, refreshToken };
}
router.post("/register", async (req, res) => {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
        return res
            .status(400)
            .json({ message: "Full name, email and password are required." });
    }
    try {
        const existingUser = await prismaClient_1.prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(409).json({ message: "Email is already registered." });
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        const user = await prismaClient_1.prisma.user.create({
            data: {
                fullName,
                email,
                password: hashedPassword,
            },
            select: {
                id: true,
                fullName: true,
                email: true,
            },
        });
        const accessToken = (0, jwt_1.signAccessToken)({ userId: user.id, email: user.email });
        const { tokenId, refreshToken } = createRefreshToken(user.id, user.email);
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        await prismaClient_1.prisma.refreshToken.create({
            data: {
                id: tokenId,
                userId: user.id,
                expiresAt,
            },
        });
        (0, cookies_1.setRefreshTokenCookie)(res, refreshToken);
        return res.status(201).json({
            message: "Registration successful.",
            accessToken,
            user,
        });
    }
    catch (error) {
        console.error("Register error:", error);
        return res
            .status(500)
            .json({ message: "Unable to complete registration." });
    }
});
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res
            .status(400)
            .json({ message: "Email and password are required." });
    }
    try {
        const user = await prismaClient_1.prisma.user.findUnique({
            where: { email },
            select: { id: true, fullName: true, email: true, password: true },
        });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const isValidPassword = await bcryptjs_1.default.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: "Invalid email or password." });
        }
        const accessToken = (0, jwt_1.signAccessToken)({ userId: user.id, email: user.email });
        const { tokenId, refreshToken } = createRefreshToken(user.id, user.email);
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        await prismaClient_1.prisma.refreshToken.create({
            data: {
                id: tokenId,
                userId: user.id,
                expiresAt,
            },
        });
        (0, cookies_1.setRefreshTokenCookie)(res, refreshToken);
        return res.json({
            message: "Login successful.",
            accessToken,
            user: { id: user.id, fullName: user.fullName, email: user.email },
        });
    }
    catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Unable to complete login." });
    }
});
router.post("/refresh", async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token missing." });
    }
    try {
        const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
        const tokenRecord = await prismaClient_1.prisma.refreshToken.findUnique({
            where: { id: payload.tokenId },
        });
        if (!tokenRecord ||
            tokenRecord.revoked ||
            tokenRecord.expiresAt < new Date() ||
            tokenRecord.userId !== payload.userId) {
            return res.status(401).json({ message: "Invalid refresh token." });
        }
        const newTokenId = crypto_1.default.randomUUID();
        const newRefreshToken = (0, jwt_1.signRefreshToken)({
            tokenId: newTokenId,
            userId: payload.userId,
            email: payload.email,
        });
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        await prismaClient_1.prisma.$transaction([
            prismaClient_1.prisma.refreshToken.update({
                where: { id: tokenRecord.id },
                data: { revoked: true, replacedByToken: newTokenId },
            }),
            prismaClient_1.prisma.refreshToken.create({
                data: {
                    id: newTokenId,
                    userId: payload.userId,
                    expiresAt,
                },
            }),
        ]);
        const accessToken = (0, jwt_1.signAccessToken)({
            userId: payload.userId,
            email: payload.email,
        });
        (0, cookies_1.setRefreshTokenCookie)(res, newRefreshToken);
        return res.json({ accessToken });
    }
    catch (error) {
        console.error("Refresh token error:", error);
        return res.status(401).json({ message: "Invalid refresh token." });
    }
});
router.post("/logout", async (req, res) => {
    const refreshToken = req.cookies.refreshToken;
    if (refreshToken) {
        try {
            const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
            await prismaClient_1.prisma.refreshToken.updateMany({
                where: { id: payload.tokenId },
                data: { revoked: true },
            });
        }
        catch { }
    }
    (0, cookies_1.clearRefreshTokenCookie)(res);
    return res.json({ message: "Logged out successfully." });
});
router.get("/me", auth_1.authMiddleware, async (req, res) => {
    const authReq = req;
    if (!authReq.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const user = await prismaClient_1.prisma.user.findUnique({
        where: { id: authReq.user.userId },
        select: { id: true, fullName: true, email: true, createdAt: true },
    });
    if (!user) {
        return res.status(404).json({ message: "User not found." });
    }
    return res.json({ user });
});
exports.default = router;

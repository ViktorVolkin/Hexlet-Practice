"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prismaClient_1 = require("../prismaClient");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/", async (_req, res) => {
    const workouts = await prismaClient_1.prisma.workout.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            user: {
                select: {
                    id: true,
                    fullName: true,
                },
            },
        },
    });
    return res.json({ workouts });
});
router.get("/mine", auth_1.authMiddleware, async (req, res) => {
    const authReq = req;
    const workouts = await prismaClient_1.prisma.workout.findMany({
        where: { userId: authReq.user?.userId },
        orderBy: { createdAt: "desc" },
    });
    return res.json({ workouts });
});
router.post("/", auth_1.authMiddleware, async (req, res) => {
    const authReq = req;
    const { title, description, date, duration, difficulty } = req.body;
    if (!title || !date || !duration || !difficulty) {
        return res
            .status(400)
            .json({ message: "Title, date, duration and difficulty are required." });
    }
    const workout = await prismaClient_1.prisma.workout.create({
        data: {
            title,
            description: description ?? null,
            date: new Date(date),
            duration,
            difficulty,
            user: {
                connect: {
                    id: authReq.user.userId,
                },
            },
        },
    });
    return res.status(201).json({ workout });
});
exports.default = router;

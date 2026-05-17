import { Router } from "express";
import { prisma } from "../prismaClient";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth";

const router = Router();

router.get("/", async (_req, res) => {
	try {
		const workouts = await prisma.$queryRaw`
            SELECT w.*, u."fullName" as "userName"
            FROM "Workout" w
            LEFT JOIN "User" u ON w."userId" = u.id
            ORDER BY w."createdAt" DESC
        `;
		return res.json({ workouts });
	} catch (e) {
		return res.status(500).json({ message: "Error fetching workouts" });
	}
});

router.get("/mine", authMiddleware, async (req, res) => {
	const authReq = req as AuthenticatedRequest;
	try {
		const workouts = await prisma.$queryRaw`
            SELECT * FROM "Workout" 
            WHERE "userId" = ${authReq.user?.userId}
            ORDER BY "createdAt" DESC
        `;
		return res.json({ workouts });
	} catch (e) {
		return res.status(500).json({ message: "Error fetching your workouts" });
	}
});

router.post("/", authMiddleware, async (req, res) => {
	const authReq = req as AuthenticatedRequest;
	const { title, description, date, duration, difficulty } = req.body;

	const id = Date.now().toString();
	const createdAt = new Date();
	const formattedDate = new Date(date);

	try {
		await prisma.$executeRaw`
            INSERT INTO "Workout" (id, title, description, date, duration, difficulty, "userId", "createdAt")
            VALUES (${id}, ${title}, ${description}, ${formattedDate}, ${duration}, ${difficulty}, ${authReq.user!.userId}, ${createdAt})
        `;
		return res.status(201).json({ message: "Workout created" });
	} catch (e) {
		console.error(e);
		return res.status(500).json({ message: "Failed to create workout" });
	}
});

export default router;

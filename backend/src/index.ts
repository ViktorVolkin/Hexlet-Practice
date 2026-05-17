import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/auth";
import workoutRoutes from "./routes/workout";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(express.json());
app.use(cookieParser());
app.use(
	cors({
		origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
		credentials: true,
	}),
);

app.get("/", (_req, res) => {
	res.json({ message: "College backend is running." });
});

app.use("/auth", authRoutes);
app.use("/workouts", workoutRoutes);

app.use((_req, res) => {
	res.status(404).json({ message: "Not found" });
});

app.listen(port, () => {
	console.log(`Backend running on http://localhost:${port}`);
});

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = __importDefault(require("./routes/auth"));
const workout_1 = __importDefault(require("./routes/workout"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = Number(process.env.PORT ?? 4000);
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL ?? "http://localhost:3000",
    credentials: true,
}));
app.get("/", (_req, res) => {
    res.json({ message: "College backend is running." });
});
app.use("/auth", auth_1.default);
app.use("/workouts", workout_1.default);
app.use((_req, res) => {
    res.status(404).json({ message: "Not found" });
});
app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
});

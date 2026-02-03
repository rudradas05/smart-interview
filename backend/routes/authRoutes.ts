import { Router } from "express";
import { signupSchema } from "../validators/auth";
import { validateBody } from "../middleware/validate";
import { registerUser } from "../controllers/authControllers";

export const authRouter = Router();

authRouter.post("/signup", validateBody(signupSchema), registerUser);

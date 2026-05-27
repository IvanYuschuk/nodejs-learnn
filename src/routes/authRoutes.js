import { Router } from "express";
import { celebrate } from "celebrate";
import { logoutUser, registerUser } from "../controllers/authControllers.js";
import { registerUserSchema } from "../validation/authValidation.js";
import { loginUser } from "../controllers/authControllers.js";
import { loginUserSchema } from "../validation/authValidation.js";

const router = Router();

router.post("/auth/register", celebrate(registerUserSchema), registerUser);
router.post("/auth/login", celebrate(loginUserSchema), loginUser);
router.post("/auth/logout", logoutUser);
export default router;


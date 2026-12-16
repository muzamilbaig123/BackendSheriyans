import { Router } from "express"
import registrController from "../controllers/auth.controller.js";

const router = Router();


router.post("/register", registrController)

export default router;
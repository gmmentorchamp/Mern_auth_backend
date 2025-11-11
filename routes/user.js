import express from "express";
import auth from "../middleware/auth.js";
import { getMe, setPaid } from "../controllers/userController.js";
const router = express.Router();

router.get("/me", auth, getMe);
router.post("/paid", auth, setPaid);

export default router;

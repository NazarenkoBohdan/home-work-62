import { Router } from "express";
import { getUsersPage, getUserPage } from "../controllers/users.controller.js";

const router = Router();

router.get("/", getUsersPage);
router.get("/:userId", getUserPage);

export default router;

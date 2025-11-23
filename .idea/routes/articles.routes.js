import { Router } from "express";
import { getArticlesPage, getArticlePage } from "../controllers/articles.controller.js";

const router = Router();

router.get("/", getArticlesPage);
router.get("/:articleId", getArticlePage);

export default router;

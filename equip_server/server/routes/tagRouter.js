import express from "express";
const router = express.Router();
import * as tagController from "../controllers/tagController.js";

router.post("/create", tagController.createTag);
router.delete("/name/", tagController.deleteTagByName);
router.delete("/:id", tagController.deleteTagById);
router.post("/update/:id", tagController.updateTag);
router.get("/:id", tagController.getTagById);
router.get("/", tagController.getAllTags);
router.get("/:id", tagController.getTagsByDetailId);

export default router;

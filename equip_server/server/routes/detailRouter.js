// detailRouter.js
import express from "express";
const router = express.Router();
import * as detailController from "../controllers/detailController.js";

router.post("/create", detailController.createDetail);
router.delete("/article/", detailController.deleteDetailByArticle);
router.delete("/:id", detailController.deleteDetailById);
router.post("/update/:id", detailController.updateDetail);
router.get("/length", detailController.getLenghtDetails);
router.get("/:id", detailController.getDetailById);
router.get("/", detailController.getAllDetails);

export default router;

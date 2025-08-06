// groupRouter.js
import express from "express";
const router = express.Router();
import * as groupController from "../controllers/groupController.js";

router.post("/create", groupController.createGroup);
router.delete("/name/", groupController.deleteGroupByName);
router.delete("/:id", groupController.deleteGroupById);
router.post("/update/:id", groupController.updateGroup);
router.get("/:id", groupController.getGroupById);
router.get("/", groupController.getAllGroups);

export default router;

import express from "express";
const router = express.Router();
import * as userController from "../controllers/userController.js";

// Маршруты для пользователей
router.post("/create", userController.createUser);
router.delete("/name/", userController.deleteUserByName);
router.delete("/:id", userController.deleteUserById);
router.post("/update/:id", userController.updateUser);
router.get("/:id", userController.getUserById);
router.get("/", userController.getAllUsers);

export default router;

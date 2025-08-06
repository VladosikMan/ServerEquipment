import express from 'express';
const router = express.Router();
import * as storeController from "../controllers/storeController.js";




// Маршруты
router.post('/create', storeController.createStore);
router.delete('/name/', storeController.deleteStoreByName);
router.delete('/:id', storeController.deleteStoreById);
router.post('/update/:id', storeController.updateStore);
router.get('/:id', storeController.getStoreById);
router.get('/', storeController.getAllStore)


export default router;
import express from 'express';
const router = express.Router();
import * as journalController from "../controllers/journalController.js";

router.post('/create', journalController.createJournal);
router.delete('/:id', journalController.deleteJournalById);
router.post('/update/:id', journalController.updateJournal);
router.get('/:id', journalController.getJournalById);
router.get('/', journalController.getAllJournals);

export default router;
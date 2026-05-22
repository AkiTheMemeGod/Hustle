import express from 'express';
import {
  getIncome,
  createIncome,
  updateIncome,
  deleteIncome,
  getSummary,
  exportCSV,
} from '../controllers/financeController.js';

const router = express.Router();

router.get('/summary', getSummary);
router.get('/export', exportCSV);
router.get('/', getIncome);
router.post('/', createIncome);
router.put('/:id', updateIncome);
router.delete('/:id', deleteIncome);

export default router;

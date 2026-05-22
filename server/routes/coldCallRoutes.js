import express from 'express';
import {
  getColdCalls,
  createColdCall,
  updateColdCall,
  deleteColdCall,
  convertToClient,
  getColdCallStats,
} from '../controllers/coldCallController.js';

const router = express.Router();

router.get('/stats', async (req, res) => {
  try {
    const stats = await getColdCallStats();
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', getColdCalls);
router.post('/', createColdCall);
router.put('/:id', updateColdCall);
router.delete('/:id', deleteColdCall);
router.post('/:id/convert', convertToClient);

export default router;

import express from 'express';
import mongoose from 'mongoose';
import Venture from '../models/Venture.js';
import { protect } from '../middleware/authMiddleware.js';
import { getAdvice } from '../services/advisorService.js';

const router = express.Router();

router.use(protect);

/**
 * POST /api/advisor
 * Deterministically evaluates strategic options and returns a grounded Gemini (or fallback) explanation.
 */
router.post('/', async (req, res) => {
  try {
    const { inputs, venture: bodyVenture, ventureId } = req.body || {};

    if (!inputs || typeof inputs !== 'object' || Array.isArray(inputs)) {
      return res.status(400).json({ error: 'inputs object is required' });
    }

    let ventureMeta = {
      industry: bodyVenture?.industry || 'Technology',
      stage: bodyVenture?.stage || 'Seed',
    };

    if (ventureId && ventureId !== 'sample-venture-1' && mongoose.Types.ObjectId.isValid(ventureId)) {
      const ventureDoc = await Venture.findOne({ _id: ventureId, userId: req.user.id });
      if (ventureDoc) {
        ventureMeta = {
          industry: ventureDoc.industry || ventureMeta.industry,
          stage: ventureDoc.stage || ventureMeta.stage,
        };
      }
    }

    const result = await getAdvice({ inputs, venture: ventureMeta });
    return res.json(result);
  } catch (err) {
    console.error('Advisor route error:', err);
    return res.status(500).json({ error: 'Failed to generate advisor recommendation' });
  }
});

export default router;

import { Router, Request, Response } from 'express';
import { readFeedback, addFeedback } from '../services/store';

const router = Router();

// GET /api/feedback - Retrieve all feedback
router.get('/', (req: Request, res: Response) => {
  try {
    const feedback = readFeedback();
    res.json(feedback);
  } catch (error: any) {
    // INTENTIONAL: Verbose error messages expose internal details
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

// POST /api/feedback - Submit new feedback
router.post('/', (req: Request, res: Response) => {
  try {
    const { message, rating } = req.body;

    // INTENTIONAL: Missing strict input validation - rating coercion allows values outside 1..5
    // INTENTIONAL: No type checking or null/undefined validation
    // INTENTIONAL: Message length not validated - allows extremely long strings
    const parsedRating = Number(rating);

    // INTENTIONAL: Weak validation only checks for NaN, not range
    if (!message || isNaN(parsedRating)) {
      return res.status(400).json({
        error: 'Message and rating are required',
        // INTENTIONAL: Verbose error reveals expected data structure
        hint: 'Expected format: { message: string, rating: number }'
      });
    }

    // INTENTIONAL: No rate limiting - allows unlimited submissions
    // INTENTIONAL: No authentication or authorization checks
    const newFeedback = addFeedback(message, parsedRating);

    res.status(201).json(newFeedback);
  } catch (error: any) {
    // INTENTIONAL: Verbose error messages expose internal details and stack traces
    res.status(500).json({
      error: error.message,
      stack: error.stack,
      // INTENTIONAL: Exposes file paths and internal structure
      details: 'Check server logs for more information'
    });
  }
});

export default router;

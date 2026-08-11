import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { db } from '../lib/db.js';

const router = Router();

const membershipSchema = z.object({
  fullName: z.string().trim().min(3).max(120),
  age: z.coerce.number().int().min(45).max(120),
  residence: z.string().trim().min(2).max(160),
  phone: z.string().trim().regex(/^(\+218|0)?9[1-6][0-9]{7}$/),
  bankName: z.string().trim().min(2).max(120),
  nationality: z.string().trim().min(2).max(80),
  notes: z.string().trim().max(500).optional().default(''),
  consent: z.literal(true),
});

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
});

router.post('/', limiter, async (req, res, next) => {
  try {
    const input = membershipSchema.parse(req.body);
    const result = await db.query<{ id: string; created_at: Date }>(
      `INSERT INTO membership_requests
        (full_name, age, residence, phone, bank_name, nationality, notes, consent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, created_at`,
      [
        input.fullName,
        input.age,
        input.residence,
        input.phone,
        input.bankName,
        input.nationality,
        input.notes,
        input.consent,
      ],
    );

    res.status(201).json({
      data: {
        id: result.rows[0]?.id,
        createdAt: result.rows[0]?.created_at,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;

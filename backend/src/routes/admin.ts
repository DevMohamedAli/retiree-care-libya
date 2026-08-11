import { Router } from 'express';
import { db } from '../lib/db.js';
import { config } from '../lib/config.js';

const router = Router();

router.use((req, res, next) => {
  const apiKey = req.header('x-admin-api-key');
  if (!apiKey || apiKey !== config.ADMIN_API_KEY) {
    res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Unauthorized' } });
    return;
  }
  next();
});

router.get('/memberships', async (_req, res, next) => {
  try {
    const result = await db.query(
      `SELECT id, full_name, age, residence, phone, bank_name, nationality, notes, status, created_at
       FROM membership_requests
       ORDER BY created_at DESC
       LIMIT 200`,
    );
    res.json({ data: result.rows });
  } catch (error) {
    next(error);
  }
});

router.patch('/memberships/:id/status', async (req, res, next) => {
  try {
    const status = String(req.body?.status ?? '').toUpperCase();
    if (!['NEW', 'CONTACTED', 'ACCEPTED', 'CLOSED'].includes(status)) {
      res.status(400).json({ error: { code: 'INVALID_STATUS', message: 'Invalid status' } });
      return;
    }

    const result = await db.query(
      `UPDATE membership_requests
       SET status = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING id, status, updated_at`,
      [status, req.params.id],
    );

    if (result.rowCount === 0) {
      res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Request not found' } });
      return;
    }
    res.json({ data: result.rows[0] });
  } catch (error) {
    next(error);
  }
});

export default router;

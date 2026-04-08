import { Router } from 'express';
import { prisma } from '../lib/prisma';
const router = Router();

router.get('/health', async (req, res) => {
  const data = await prisma.test.findMany();

  res.json({ status: 'OK', data });
});

export default router;

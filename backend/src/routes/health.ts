// src/routes/health.ts
import { Router } from "express";
import { prisma2 } from "@/utils/prisma2";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    // optional lightweight DB ping
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true, service: "clustr-api", db: "up" });
  } catch (e) {
    next(e);
  }
});

export default router;

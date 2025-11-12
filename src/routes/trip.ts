import express from "express";
import { prisma } from "../utils/prisma-pagination.js";

const router = express.Router();

// 取得使用者的行程列表
router.get("/:userId", async (req, res) => {
  const userId = Number(req.params.userId);
  const trips = await prisma.tripPlan.findMany({ where: { userId } });
  res.json({ success: true, data: trips });
});

// 建立行程
router.post("/", async (req, res) => {
  const { userId, title, area, startDate, endDate } = req.body;
  const trip = await prisma.tripPlan.create({
    data: {
      userId,
      title,
      area,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
    },
  });
  res.json({ success: true, data: trip });
});

// 編輯行程
router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { title, area, startDate, endDate } = req.body;
  const trip = await prisma.tripPlan.update({
    where: { id },
    data: {
      title,
      area,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
    },
  });
  res.json({ success: true, data: trip });
});

export default router;

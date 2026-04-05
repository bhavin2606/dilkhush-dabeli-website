import { type Request, type Response } from 'express';
import prisma from '../config/prisma.js';

export const createInquiry = async (req: Request, res: Response) => {
  const { type, fullName, email, phone, city, message } = req.body;
  try {
    const inquiry = await prisma.inquiry.create({
      data: { type, fullName, email, phone, city, message },
    });
    res.status(201).json(inquiry);
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit inquiry' });
  }
};

export const getInquiries = async (req: Request, res: Response) => {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
};

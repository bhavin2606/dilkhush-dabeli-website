import { type Request, type Response } from 'express';
import prisma from '../config/prisma.js';

export const getProducts = async (req: Request, res: Response) => {
  const { isRawMaterial } = req.query;
  try {
    const products = await prisma.product.findMany({
      where: isRawMaterial !== undefined ? { isRawMaterial: isRawMaterial === 'true' } : {},
      include: { category: true }
    });
    res.json(products);
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  const { name, description, basePrice, categoryId, image, isRawMaterial } = req.body;
  try {
    const product = await prisma.product.create({
      data: { name, description, basePrice, categoryId, image, isRawMaterial },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const data = req.body;
  try {
    const product = await prisma.product.update({
      where: { id },
      data,
    });
    res.json(product);
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  try {
    await prisma.product.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true }
    });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
};

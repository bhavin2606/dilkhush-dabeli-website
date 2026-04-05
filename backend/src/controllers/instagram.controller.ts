import { type Request, type Response } from 'express';
import prisma from '../config/prisma.js';

const getInstagramPreview = (url: string) => {
  try {
    const regex = /\/(?:p|reels|tv)\/([A-Za-z0-9_-]+)/;
    const match = url.match(regex);
    if (match && match[1]) {
      return `https://www.instagram.com/p/${match[1]}/media/?size=l`;
    }
    return null;
  } catch (e) {
    return null;
  }
};

export const getInstagramPosts = async (req: Request, res: Response) => {
  try {
    const posts = await prisma.instagramPost.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch instagram posts' });
  }
};

export const createInstagramPost = async (req: Request, res: Response) => {
  const { postUrl, isVisible, sortOrder } = req.body;
  let { imagePreview } = req.body;
  
  if (!imagePreview || imagePreview.includes('unsplash.com')) {
    imagePreview = getInstagramPreview(postUrl) || imagePreview;
  }

  try {
    const post = await prisma.instagramPost.create({
      data: { postUrl, imagePreview, isVisible, sortOrder },
    });
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create instagram post' });
  }
};

export const updateInstagramPost = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const data = req.body;

  if (data.postUrl && (!data.imagePreview || data.imagePreview.includes('unsplash.com'))) {
    data.imagePreview = getInstagramPreview(data.postUrl) || data.imagePreview;
  }

  try {
    const post = await prisma.instagramPost.update({
      where: { id },
      data,
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update instagram post' });
  }
};

export const deleteInstagramPost = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  try {
    await prisma.instagramPost.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete instagram post' });
  }
};

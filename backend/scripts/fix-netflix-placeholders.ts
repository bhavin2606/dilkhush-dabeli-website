import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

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

async function main() {
  const posts = await prisma.instagramPost.findMany();
  let updatedCount = 0;

  for (const post of posts) {
    const newPreview = getInstagramPreview(post.postUrl);
    if (newPreview && post.imagePreview !== newPreview) {
      await prisma.instagramPost.update({
        where: { id: post.id },
        data: { imagePreview: newPreview }
      });
      updatedCount++;
    }
  }

  console.log(`Successfully updated ${updatedCount} posts with real Instagram previews.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

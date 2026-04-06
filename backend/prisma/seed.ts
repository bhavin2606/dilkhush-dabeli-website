import { PrismaClient } from '@prisma/client';
import process from 'process';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.branch.deleteMany();
  await prisma.user.deleteMany();

  // Create Categories
  const catRegular = await prisma.category.create({ data: { name: 'Regular Dabeli' } });
  const catCheese = await prisma.category.create({ data: { name: 'Cheese Dabeli' } });
  const catButter = await prisma.category.create({ data: { name: 'Butter Dabeli' } });
  const catJumbo = await prisma.category.create({ data: { name: 'Jumbo Dabeli' } });
  const catDrinks = await prisma.category.create({ data: { name: 'Drinks' } });
  const catRaw = await prisma.category.create({ data: { name: 'Raw Materials' } });

  // Create Branches
  await prisma.branch.createMany({
    data: [
      {
        name: 'Sai Vihar Branch',
        address: 'Shop No- 4, Sai Vihar Residency, Opp Jalaram Mandir BSNL Office Road, Sardar Patel Marg, Bardoli, Gujarat 394601',
        phone: '08141443880',
        city: 'Bardoli',
      },
      {
        name: 'Seven Leaf Branch',
        address: 'Shop No B 21, Seven Leaf Arcade Dhamdod Road, Bardoli, Dhamdod Lumbha, Gujarat 394601',
        phone: '07016227626',
        city: 'Bardoli',
      },
    ],
  });

  // Create Products
  await prisma.product.createMany({
    data: [
      {
        name: 'Regular Dabeli',
        description: 'The classic Katchi style Dabeli with our secret masala and pomegranate.',
        basePrice: 30,
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
        categoryId: catRegular.id,
      },
      {
        name: 'Cheese Dabeli',
        description: 'Loaded with premium processed cheese and extra butter.',
        basePrice: 50,
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
        categoryId: catCheese.id,
      },
      {
        name: 'Butter Dabeli',
        description: 'Extra buttery goodness for a richer experience.',
        basePrice: 40,
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
        categoryId: catButter.id,
      },
      {
        name: 'Jumbo Dabeli',
        description: 'Large bun with double stuffing for the big appetite.',
        basePrice: 60,
        image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
        categoryId: catJumbo.id,
      },
      {
        name: 'Coca Cola',
        description: 'Chilled 250ml bottle.',
        basePrice: 20,
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
        categoryId: catDrinks.id,
      },
      {
        name: 'Dilkhush Dabeli Masala',
        description: 'Our signature secret masala blend. Makes 50 Dabelis.',
        basePrice: 150,
        image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
        categoryId: catRaw.id,
        isRawMaterial: true,
      },
    ],
  });

  // Create Instagram Posts (Meme Section)
  await prisma.instagramPost.createMany({
    data: [
      {
        postUrl: 'https://www.instagram.com/p/DWQ_wTJD5vl/?igsh=MWZ5ZTNvdWZ4eXN5YQ==',
        imagePreview: '/01.jpg',
        isVisible: true,
        sortOrder: 1,
      },
      {
        postUrl: 'https://www.instagram.com/p/DWJRWrsj_ig/?igsh=MWRydnh4amtrOXUxYg==',
        imagePreview: '/02.jpg',
        isVisible: true,
        sortOrder: 2,
      },
      {
        postUrl: 'https://www.instagram.com/p/DV8ZXyWAO9n/?igsh=MTk1NjN0OGNhN3Joag==',
        imagePreview: '/03.jpg',
        isVisible: true,
        sortOrder: 3,
      },
      {
        postUrl: 'https://www.instagram.com/p/DUiWUqfgnvg/?igsh=YmFjOXE1ZDdkam9i',
        imagePreview: '/04.jpg',
        isVisible: true,
        sortOrder: 4,
      },
      {
        postUrl: 'https://www.instagram.com/p/DS2JbzfgQfc/?igsh=ODFjMDQ5eHpyb3B5',
        imagePreview: '/05.jpg',
        isVisible: true,
        sortOrder: 5,
      },
      {
        postUrl: 'https://www.instagram.com/p/DR4VFL0jCs4/?igsh=a2RuZzFvZjczbDlx',
        imagePreview: '/06.jpg',
        isVisible: true,
        sortOrder: 6,
      },
    ],
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

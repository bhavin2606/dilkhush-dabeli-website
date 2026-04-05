import { PrismaClient } from '@prisma/client';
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
                name: 'Station Branch',
                address: 'Opp. Railway Station, Kutch',
                phone: '9876543210',
                city: 'Bardoli',
            },
            {
                name: 'Town Branch',
                address: 'Main Bazaar, Town Hall Road, Kutch',
                phone: '9876543211',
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
                price: 30,
                image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
                categoryId: catRegular.id,
            },
            {
                name: 'Cheese Dabeli',
                description: 'Loaded with premium processed cheese and extra butter.',
                price: 50,
                image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop',
                categoryId: catCheese.id,
            },
            {
                name: 'Butter Dabeli',
                description: 'Extra buttery goodness for a richer experience.',
                price: 40,
                image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
                categoryId: catButter.id,
            },
            {
                name: 'Jumbo Dabeli',
                description: 'Large bun with double stuffing for the big appetite.',
                price: 60,
                image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
                categoryId: catJumbo.id,
            },
            {
                name: 'Coca Cola',
                description: 'Chilled 250ml bottle.',
                price: 20,
                image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop',
                categoryId: catDrinks.id,
            },
            {
                name: 'Dilkhush Dabeli Masala',
                description: 'Our signature secret masala blend. Makes 50 Dabelis.',
                price: 150,
                image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop',
                categoryId: catRaw.id,
                isRawMaterial: true,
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
//# sourceMappingURL=seed.js.map
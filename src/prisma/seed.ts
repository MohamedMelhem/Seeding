import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
import { faker } from '@faker-js/faker';
 
 
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    port: Number(process.env.DATABASE_PORT),
    database: process.env.DATABASE_DB,
});
const db = new PrismaClient({ adapter });
 
async function main() {
    try {
        console.log('Seeding...');

        await db.category.createMany({
            data : [
                {
                    name: 'Tejtermék'
                },
                {
                    name: 'Hús'
                },
                {
                    name: 'Zöldség'
                },
                {
                    name: 'Gyümölcs'
                }
            ]
        });
        for (let i = 1; i <= 1000; i++) {
            await db.product.create({
                data: {
                    name: faker.commerce.productName(),
                    price: faker.number.int({ min: 100, max: 10000 , multipleOf: 100}),
                    saleStart: faker.date.past(),
                    allergy : 'None',
                    categoryId:  1
                },
            });
        }
    } finally {
        db.$disconnect();
    }
}
main()
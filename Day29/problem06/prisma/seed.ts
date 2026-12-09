import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.post.createMany({
    data: [
      {
        title: 'Getting Started with Next.js',
        content: 'Next.js is a powerful React framework...',
        slug: 'getting-started-nextjs',
        published: true,
        category: 'Tutorial',
        tags: ['nextjs', 'react'],
      },
      {
        title: 'Tailwind CSS Tips',
        content: 'Tailwind CSS makes styling easy...',
        slug: 'tailwind-css-tips',
        published: true,
        category: 'CSS',
        tags: ['tailwind', 'css'],
      },
      {
        title: 'Database with Prisma',
        content: 'Prisma is a modern ORM...',
        slug: 'database-prisma',
        published: true,
        category: 'Database',
        tags: ['prisma', 'database'],
      },
    ],
  });
  
  console.log('Seed data created!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

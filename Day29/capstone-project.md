# Day 29: Capstone Project - Blog App (Part 1)

## 📚 Aaj Kya Karoge?
- Blog app setup
- Database schema
- Basic CRUD
- UI components

---

## 🎯 Project Requirements

### Features:
1. ✅ User authentication
2. ✅ Create/Edit/Delete posts
3. ✅ Categories/Tags
4. ✅ Comments
5. ✅ Search
6. ✅ Dark mode
7. ✅ Responsive design

---

## 🗄️ Database Schema

```tsx
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  password  String
  posts     Post[]
  comments  Comment[]
  createdAt DateTime @default(now())
}

model Post {
  id          String    @id @default(cuid())
  title       String
  content     String
  slug        String    @unique
  published   Boolean   @default(false)
  author      User?     @relation(fields: [authorId], references: [id])
  authorId    String?
  category    String?
  tags        String[]
  comments    Comment[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  post      Post?    @relation(fields: [postId], references: [id])
  postId    String?
  author    User?    @relation(fields: [authorId], references: [id])
  authorId  String?
  createdAt DateTime @default(now())
}
```

---

## 📝 Day 29 Tasks

1. ✅ Setup project
2. ✅ Create Prisma schema
3. ✅ Build layout
4. ✅ Create home page
5. ✅ Build post list

---

## ✅ Next Steps
- Kal hum blog app complete karenge

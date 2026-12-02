# Day 28: Practice Problems

## 🎯 Instructions
Security practices karo. Input validation, sanitization, aur protection implement karo.

---

## Problem 1: Input Sanitization
**Input sanitization implement karo:**

```tsx
// lib/sanitize.ts
export function sanitizeInput(input: string): string {
  return input
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/[<>"'&]/g, '') // Remove special chars
    .trim();
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < 8) errors.push('Password must be at least 8 characters');
  if (!/[A-Z]/.test(password)) errors.push('Password must contain uppercase letter');
  if (!/[a-z]/.test(password)) errors.push('Password must contain lowercase letter');
  if (!/[0-9]/.test(password)) errors.push('Password must contain number');
  
  return { valid: errors.length === 0, errors };
}

// app/actions.ts
'use server';
import { sanitizeInput, validateEmail, validatePassword } from '@/lib/sanitize';

export async function registerUser(formData: FormData) {
  const name = sanitizeInput(formData.get('name') as string);
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  const errors: Record<string, string> = {};
  
  if (name.length < 2) errors.name = 'Name must be at least 2 characters';
  if (!validateEmail(email)) errors.email = 'Invalid email format';
  
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) errors.password = passwordCheck.errors.join(', ');
  
  if (Object.keys(errors).length > 0) return { errors };
  
  return { success: true };
}
```

✅ **Check:** Input validation kaam kar raha hai?

---

## Problem 2: Form with CSRF Protection
**CSRF protection with Server Actions:**

```tsx
// app/contact/page.tsx
"use client";
import { useState } from 'react';

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  async function handleSubmit(formData: FormData) {
    // Server Actions automatically handle CSRF
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    
    const newErrors: Record<string, string> = {};
    
    if (!name || name.length < 2) newErrors.name = 'Name must be at least 2 characters';
    if (!email || !email.includes('@')) newErrors.email = 'Invalid email';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    alert('Form submitted securely!');
  }
  
  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Contact (CSRF Protected)</h1>
      <form action={handleSubmit} className="space-y-4">
        <div>
          <input type="text" name="name" placeholder="Name" className={`w-full border rounded-lg px-4 py-2 ${errors.name ? 'border-red-500' : ''}`} />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>
        <div>
          <input type="email" name="email" placeholder="Email" className={`w-full border rounded-lg px-4 py-2 ${errors.email ? 'border-red-500' : ''}`} />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>
        <button type="submit" className="w-full bg-blue-500 text-white px-6 py-2 rounded-lg">Send</button>
      </form>
    </div>
  );
}
```

✅ **Check:** Form secure hai?

---

## Problem 3: Password Hashing
**Password hashing setup karo:**

```bash
npm install bcryptjs
npm install -D @types/bcryptjs
```

```tsx
// lib/auth.ts
import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// app/actions.ts
'use server';
import { hashPassword } from '@/lib/auth';

export async function registerUser(formData: FormData) {
  const password = formData.get('password') as string;
  const hashedPassword = await hashPassword(password);
  
  // Store hashedPassword in database
  console.log('Hashed password:', hashedPassword);
  
  return { success: true };
}
```

✅ **Check:** Password hash ho raha hai?

---

## Problem 4: Rate Limiting
**Rate limiting implement karo:**

```tsx
// lib/rate-limit.ts
const rateLimit = new Map<string, number[]>();

export function checkRateLimit(ip: string, limit = 10, windowMs = 60000): boolean {
  const now = Date.now();
  const timestamps = rateLimit.get(ip) || [];
  const filtered = timestamps.filter(t => now - t < windowMs);
  
  if (filtered.length >= limit) {
    return false; // Rate limited
  }
  
  filtered.push(now);
  rateLimit.set(ip, filtered);
  return true; // Allowed
}

// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limit';

export async function POST(request: NextRequest) {
  const ip = request.ip || 'unknown';
  
  if (!checkRateLimit(ip, 5, 60000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }
  
  // Process request
  return NextResponse.json({ success: true });
}
```

✅ **Check:** Rate limiting kaam kar raha hai?

---

## Problem 5: XSS Prevention
**XSS prevention implement karo:**

```tsx
// lib/sanitize.ts
export function escapeHtml(input: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  
  return input.replace(/[&<>"']/g, char => map[char]);
}

// app/display/page.tsx
import { escapeHtml } from '@/lib/sanitize';

export default function DisplayPage({ userInput }: { userInput: string }) {
  const safeHtml = escapeHtml(userInput);
  
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Safe Display</h1>
      <div dangerouslySetInnerHTML={{ __html: safeHtml }} />
    </div>
  );
}
```

✅ **Check:** XSS prevented hai?

---

## Problem 6: Environment Variables Security
**Secure environment variables:**

```bash
# .env.local (NEVER commit this)
DATABASE_URL="postgresql://..."
NEXTAUTH_SECRET="super-secret"
API_KEY="secret-api-key"

# .env.example (commit this)
DATABASE_URL=""
NEXTAUTH_SECRET=""
API_KEY=""
```

```tsx
// lib/env.ts
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(1),
  API_KEY: z.string().min(1),
});

export const env = envSchema.parse(process.env);
```

✅ **Check:** Environment variables secure hain?

---

## Problem 7: Secure Headers
**Secure headers set karo:**

```tsx
// next.config.ts
import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: securityHeaders,
    },
  ],
};

export default nextConfig;
```

✅ **Check:** Security headers set hain?

---

## Problem 8: Input Length Limits
**Input length limits lagao:**

```tsx
// app/actions.ts
'use server';

export async function submitForm(formData: FormData) {
  const name = formData.get('name') as string;
  const message = formData.get('message') as string;
  
  const limits = {
    name: { min: 2, max: 50 },
    message: { min: 10, max: 1000 },
  };
  
  const errors: Record<string, string> = {};
  
  if (name.length < limits.name.min || name.length > limits.name.max) {
    errors.name = `Name must be ${limits.name.min}-${limits.name.max} characters`;
  }
  
  if (message.length < limits.message.min || message.length > limits.message.max) {
    errors.message = `Message must be ${limits.message.min}-${limits.message.max} characters`;
  }
  
  if (Object.keys(errors).length > 0) return { errors };
  
  return { success: true };
}
```

✅ **Check:** Input limits kaam kar rahe hain?

---

## Problem 9: Secure File Upload
**Secure file upload:**

```tsx
// lib/upload.ts
export function validateFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
  
  if (file.size > maxSize) {
    return { valid: false, error: 'File too large (max 5MB)' };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type' };
  }
  
  return { valid: true };
}

// app/api/upload/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { validateFile } from '@/lib/upload';

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get('file') as File;
  
  const validation = validateFile(file);
  if (!validation.valid) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }
  
  // Process file
  return NextResponse.json({ success: true });
}
```

✅ **Check:** File upload secure hai?

---

## Problem 10: Complete Security Setup
**Complete security setup karo:**

```tsx
// lib/security.ts
export function sanitizeInput(input: string): string {
  return input.replace(/<[^>]*>/g, '').trim();
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);
}

// app/actions.ts
'use server';
import { sanitizeInput, validateEmail, validatePassword } from '@/lib/security';

export async function secureAction(formData: FormData) {
  const name = sanitizeInput(formData.get('name') as string);
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  const errors: Record<string, string> = {};
  
  if (name.length < 2) errors.name = 'Invalid name';
  if (!validateEmail(email)) errors.email = 'Invalid email';
  if (!validatePassword(password)) errors.password = 'Weak password';
  
  if (Object.keys(errors).length > 0) return { errors };
  
  return { success: true };
}

// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
      ],
    },
  ],
};

export default nextConfig;
```

✅ **Check:** Complete security setup kaam kar raha hai?

---

## ✅ Checklist
- [ ] Problem 1: Input sanitization
- [ ] Problem 2: CSRF protection
- [ ] Problem 3: Password hashing
- [ ] Problem 4: Rate limiting
- [ ] Problem 5: XSS prevention
- [ ] Problem 6: Environment variables
- [ ] Problem 7: Secure headers
- [ ] Problem 8: Input length limits
- [ ] Problem 9: Secure file upload
- [ ] Problem 10: Complete security setup

# Day 28: Security

## 📚 Aaj Kya Seekhoge?
- Security best practices
- Input validation
- XSS prevention
- CSRF protection

---

## 🔒 Security Overview

```mermaid
graph TD
    A[Security] --> B[Input Validation]
    A --> C[Authentication]
    A --> D[Authorization]
    A --> E[Data Protection]
    B --> F[Sanitize inputs]
    C --> G[Secure sessions]
    D --> H[Role-based access]
    E --> I[Encrypt sensitive data]
```

---

## 🛡️ Security Checklist

```
✅ Input validation on server
✅ Use Server Actions for mutations
✅ Environment variables for secrets
✅ HTTPS only
✅ Content Security Policy
✅ Rate limiting
✅ SQL injection prevention (Prisma)
```

---

## 📝 Input Validation

```tsx
// app/actions.ts
'use server';

export async function sanitizeInput(formData: FormData) {
  const name = formData.get('name') as string;
  
  // Remove HTML tags
  const sanitized = name.replace(/<[^>]*>/g, '');
  
  // Trim whitespace
  const trimmed = sanitized.trim();
  
  // Validate length
  if (trimmed.length < 2 || trimmed.length > 50) {
    return { error: 'Name must be 2-50 characters' };
  }
  
  return { success: true, name: trimmed };
}
```

---

## 🎯 Aaj Ka Summary

| Threat | Prevention |
|--------|------------|
| XSS | Input sanitization |
| CSRF | Server Actions |
| SQL Injection | Prisma ORM |
| Secrets | Environment variables |

---

## ✅ Next Steps
- Kal hum **Phase 4 Revision** karenge
- Aaj ke practice problems solve karo

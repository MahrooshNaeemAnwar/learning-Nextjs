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
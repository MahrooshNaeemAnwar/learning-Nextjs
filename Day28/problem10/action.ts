'use server';
import { sanitizeInput, validateEmail, validatePassword } from './security';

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

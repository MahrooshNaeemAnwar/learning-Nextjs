'use server';
import { hashPassword } from '@/lib/auth';

export async function registerUser(formData: FormData) {
  const password = formData.get('password') as string;
  const hashedPassword = await hashPassword(password);
  
  console.log('Hashed password:', hashedPassword);
  
  return { success: true };
}
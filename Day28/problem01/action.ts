'use server';
import {sanitizeInput, validateEmail, validatePassword} from './lib/sanitize';

export async function RegisterUser(formdata:FormData){
    const name= sanitizeInput(formdata.get('name') as string);
    const email=formdata.get('email') as string;
    const password=formdata.get('password') as string;

    const errors:Record<string,string[]> = {};
    
  if (name.length < 2) errors.name = 'Name must be at least 2 characters';
  if (!validateEmail(email)) errors.email = 'Invalid email format';
  
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) errors.password = passwordCheck.errors.join(', ');
  
  if (Object.keys(errors).length > 0) return { errors };
  
  return { success: true };
} 
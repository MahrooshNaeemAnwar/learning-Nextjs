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

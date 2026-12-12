"use server";

// Day13: Server Actions — contact aur newsletter forms ke liye
export type FormState = {
  success?: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export async function submitContact(
  prevState: FormState | null,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  const errors: Record<string, string> = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email || !email.includes("@")) {
    errors.email = "Invalid email address";
  }
  if (!message || message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  if (Object.keys(errors).length > 0) {
    return { errors };
  }

  console.log("Contact form:", { name, email, message });
  return {
    success: true,
    message: `Thank you ${name}! Your message has been sent.`,
  };
}

export async function subscribeNewsletter(
  prevState: FormState | null,
  formData: FormData
): Promise<FormState> {
  const email = formData.get("email") as string;

  if (!email || !email.includes("@")) {
    return { errors: { email: "Invalid email address" } };
  }

  console.log("Newsletter subscribe:", email);
  return {
    success: true,
    message: "Subscribed! Aapko har week Next.js tips milenge.",
  };
}

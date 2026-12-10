'use server';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function addComment(formData: FormData) {
  const content = formData.get('content') as string;
  const postId = formData.get('postId') as string;
  
  if (!content || content.length < 3) {
    return { error: 'Comment too short' };
  }
  
  await prisma.comment.create({ data: { content, postId } });
  revalidatePath('/posts');
  return { success: true };
}

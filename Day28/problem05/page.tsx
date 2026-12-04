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
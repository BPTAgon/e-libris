import { sanitizeAndParse } from "@/utils/safeHTML";

export default function BookDescription({ desc }: { desc: string }) {
  return (
    <div className="overflow-scroll h-full prose dark:prose-invert max-w-2xl">
      <h1>Description</h1>
      <div>{sanitizeAndParse(desc)}</div>
    </div>
  );
}

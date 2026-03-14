import { FileText } from "lucide-react";

type Attachment = {
  id: string;
  name: string;
  size: string;
};

type AttachmentListProps = {
  items: Attachment[];
};

export function AttachmentList({ items }: AttachmentListProps) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">No attachments.</p>;
  }

  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
          <span className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-muted-foreground" />
            {item.name}
          </span>
          <span className="text-xs text-muted-foreground">{item.size}</span>
        </li>
      ))}
    </ul>
  );
}

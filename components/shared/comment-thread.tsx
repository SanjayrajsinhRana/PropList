"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Comment = {
  id: string;
  author: string;
  content: string;
  at: string;
};

type CommentThreadProps = {
  initialComments?: Comment[];
};

export function CommentThread({ initialComments = [] }: CommentThreadProps) {
  const [comments, setComments] = useState(initialComments);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const content = String(form.get("content") ?? "").trim();
    if (!content) return;

    setComments((current) => [
      {
        id: crypto.randomUUID(),
        author: "You",
        content,
        at: "just now",
      },
      ...current,
    ]);

    event.currentTarget.reset();
  }

  return (
    <div className="space-y-3">
      <form onSubmit={onSubmit} className="space-y-2">
        <Textarea name="content" placeholder="Write a comment..." />
        <Button type="submit" size="sm">Post comment</Button>
      </form>
      <ul className="space-y-2">
        {comments.map((comment) => (
          <li key={comment.id} className="rounded-md border border-border px-3 py-2">
            <p className="text-sm font-medium">{comment.author}</p>
            <p className="text-sm text-muted-foreground">{comment.content}</p>
            <p className="text-xs text-muted-foreground">{comment.at}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

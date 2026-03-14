type TimelineEvent = {
  id: string;
  label: string;
  by: string;
  when: string;
};

type ActivityTimelineProps = {
  items: TimelineEvent[];
};

export function ActivityTimeline({ items }: ActivityTimelineProps) {
  return (
    <ol className="space-y-3">
      {items.map((item) => (
        <li key={item.id} className="rounded-md border border-border px-3 py-2">
          <p className="text-sm font-medium">{item.label}</p>
          <p className="text-xs text-muted-foreground">
            {item.by} • {item.when}
          </p>
        </li>
      ))}
    </ol>
  );
}

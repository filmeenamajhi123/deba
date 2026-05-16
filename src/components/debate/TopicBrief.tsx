import { memo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { topics, type Side } from "@/data/mockData";

export const TopicBrief = memo(function TopicBrief({
  topic,
  side,
}: {
  topic: (typeof topics)[number];
  side: Side;
}) {
  const starterIdeas = side === "For" ? topic.sampleArguments.for : topic.sampleArguments.against;

  return (
    <Card className="border-border/60 bg-card/90 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">{topic.category}</Badge>
        <Badge variant="outline">{topic.difficulty}</Badge>
      </div>
      <h3 className="mt-3 text-base font-bold leading-snug">{topic.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{topic.description}</p>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Key angles
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {topic.points.map((point) => (
            <span key={point} className="rounded-md bg-muted px-2.5 py-1 text-xs">
              {point}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-border/60 pt-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {side} starter
        </p>
        <p className="mt-2 text-sm leading-relaxed">{starterIdeas[0]}</p>
      </div>
    </Card>
  );
});

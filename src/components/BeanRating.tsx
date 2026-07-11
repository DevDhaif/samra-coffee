import Bean from "@/components/art/Bean";

export default function BeanRating({
  level,
  label,
}: {
  level: number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={i < level ? "text-espresso" : "text-espresso/20"}
        >
          <Bean className="h-4 w-4" />
        </span>
      ))}
    </div>
  );
}

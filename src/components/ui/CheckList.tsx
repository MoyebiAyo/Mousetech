import { Check } from "lucide-react";

export default function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          <Check aria-hidden="true" className="mt-0.5 h-5 w-5 flex-shrink-0 text-orange" strokeWidth={3} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

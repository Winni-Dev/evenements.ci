import { Check } from "lucide-react";

interface ChipSelectProps {
  items: string[];
  selected: string[];
  onToggle: (item: string) => void;
  multi?: boolean;
}

const ChipSelect = ({ items, selected, onToggle, multi = true }: ChipSelectProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const isActive = selected.includes(item);
        return (
          <button
            key={item}
            type="button"
            onClick={() => onToggle(item)}
            className={`px-4 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-200 flex items-center gap-1.5 border ${
              isActive
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-card text-foreground border-border hover:border-primary/40 hover:shadow-sm"
            }`}
          >
            {isActive && <Check className="w-3.5 h-3.5" />}
            {item}
          </button>
        );
      })}
    </div>
  );
};

export default ChipSelect;

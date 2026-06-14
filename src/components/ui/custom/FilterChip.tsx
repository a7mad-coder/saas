import { X } from 'lucide-react';

interface FilterChipProps {
  label: string;
  onRemove: () => void;
}

export default function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-violet-600/15 border border-violet-600/30 rounded-md text-xs font-medium text-violet-400">
      {label}
      <button
        onClick={onRemove}
        className="ml-0.5 hover:bg-red-500/20 hover:text-red-400 rounded p-0.5 transition-colors"
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

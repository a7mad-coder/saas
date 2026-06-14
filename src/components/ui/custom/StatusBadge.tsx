import { getStatusBadgeClasses } from '@/data/mockData';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-medium uppercase tracking-wider ${getStatusBadgeClasses(status)} ${size === 'md' ? 'text-xs' : 'text-[10px]'}`}>
      {status}
    </span>
  );
}

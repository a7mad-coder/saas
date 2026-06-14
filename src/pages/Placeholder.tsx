import TopBar from '@/components/layout/TopBar';

interface PlaceholderProps {
  title: string;
  subtitle?: string;
}

export default function Placeholder({ title, subtitle }: PlaceholderProps) {
  return (
    <div className="min-h-screen">
      <TopBar title={title} subtitle={subtitle} />
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <div className="w-16 h-16 bg-violet-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚧</span>
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">{title} — Coming Soon</h2>
          <p className="text-sm text-zinc-500">This module is under development</p>
        </div>
      </div>
    </div>
  );
}

interface PlatformBadgeProps {
  platform: string;
  showLabel?: boolean;
}

const platformConfig: Record<string, { className: string; label: string }> = {
  Instagram: { className: 'bg-gradient-to-r from-pink-600 to-orange-500 text-white', label: 'IG' },
  TikTok: { className: 'bg-black border border-zinc-700 text-white', label: 'TT' },
  Snapchat: { className: 'bg-yellow-400 text-black', label: 'SC' },
  YouTube: { className: 'bg-red-600 text-white', label: 'YT' },
  Twitter: { className: 'bg-zinc-800 text-white', label: 'X' },
};

export default function PlatformBadge({ platform }: PlatformBadgeProps) {
  const config = platformConfig[platform] || platformConfig.Twitter;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold ${config.className}`}>
      <span>{config.label}</span>
    </span>
  );
}

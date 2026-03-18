import { useEffect, useState } from "react";

interface ScoreBarProps {
  label: string;
  value: number;
  color: string;
}

export default function ScoreBar({ label, value, color }: ScoreBarProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value * 10), 100);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="flex items-center gap-3">
      <span className="w-36 text-sm text-gray-600 text-right shrink-0">
        {label}
      </span>
      <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-800 ease-out"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
      <span className="w-8 text-sm font-semibold text-gray-700 text-right">
        {value}
      </span>
    </div>
  );
}
